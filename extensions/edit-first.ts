/**
 * pi-edit-first — make the agent edit, not rewrite.
 *
 * Zero prompt tokens: enforcement happens in a `tool_call` hook. The model only
 * sees a short reason when a call is blocked.
 *
 * Rules
 *   1. `write` over an existing file longer than `maxWriteLines` is blocked → use `edit`.
 *   2. `write` of a project manifest (Cargo.toml, settings.gradle[.kts], package.json)
 *      in a directory with no project yet is blocked → use a scaffolder.
 *
 * Commands
 *   /edit-first               status + block count
 *   /edit-first off | on      disable / enable for this session
 *   /edit-first allow <path>  allow the next full rewrite of <path> (one-shot)
 *
 * Config (optional): <agent dir>/edit-first.json
 *   { "maxWriteLines": 40, "scaffold": true, "ignore": ["CHANGELOG.md", "*.lock"] }
 */

import { existsSync } from "node:fs";
import { open, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

interface Config {
	maxWriteLines: number;
	scaffold: boolean;
	ignore: string[];
}

const DEFAULTS: Config = { maxWriteLines: 40, scaffold: true, ignore: [] };

/** Where pi keeps its config: PI_CODING_AGENT_DIR, then $XDG_CONFIG_HOME/pi/agent, then ~/.pi/agent. */
export function resolveAgentDir(env: Record<string, string | undefined>, home: string): string {
	if (env.PI_CODING_AGENT_DIR) return env.PI_CODING_AGENT_DIR;
	if (env.XDG_CONFIG_HOME) return join(env.XDG_CONFIG_HOME, "pi", "agent");
	return join(home, ".pi", "agent");
}

const agentDir = () => resolveAgentDir(process.env, homedir());

async function loadConfig(): Promise<Config> {
	try {
		const p = JSON.parse(await readFile(join(agentDir(), "edit-first.json"), "utf8"));
		return {
			maxWriteLines:
				Number.isFinite(p.maxWriteLines) && p.maxWriteLines > 0 ? p.maxWriteLines : DEFAULTS.maxWriteLines,
			scaffold: typeof p.scaffold === "boolean" ? p.scaffold : DEFAULTS.scaffold,
			ignore: Array.isArray(p.ignore) ? p.ignore.filter((x: unknown) => typeof x === "string") : [],
		};
	} catch {
		return { ...DEFAULTS };
	}
}

const globCache = new Map<string, RegExp | null>();

/** Compile a glob once; `null` for absurd patterns (ignored rather than risk slow matching). */
function globToRegExp(pat: string): RegExp | null {
	let re = globCache.get(pat);
	if (re === undefined) {
		const body = pat.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*+/g, "*").replace(/\*/g, "[^/]*").replace(/\?/g, "[^/]");
		re = pat.length > 256 ? null : new RegExp(`^${body}$`);
		if (globCache.size > 1024) globCache.clear();
		globCache.set(pat, re);
	}
	return re;
}

/** Minimal glob (`*` = anything except `/`, `?` = one such character) against the path or its basename. `\` counts as `/`. */
export function matchesIgnore(path: string, patterns: string[]): boolean {
	const p = path.replaceAll("\\", "/");
	const base = basename(p);
	return patterns.some((pat) => {
		const re = globToRegExp(pat);
		return re !== null && (re.test(p) || re.test(base));
	});
}

// ---------------------------------------------------------------------------
// Path handling — mirrors pi's own tool path resolution (`resolveToCwd`), so the
// guard looks at the same file the tool will: `@file`, `~/file`, `file://…`,
// Unicode spaces and Windows shell paths are normalised exactly as pi does.
// ---------------------------------------------------------------------------

const UNICODE_SPACES = /[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g;

function normalizeWindowsShellPath(filePath: string): string {
	if (!filePath.startsWith("/") || filePath.startsWith("//") || filePath.includes("\\")) return filePath;
	const m = filePath.match(/^\/(?:mnt\/|cygdrive\/)?([a-z])(?:\/(.*))?$/i);
	if (!m) return filePath;
	return `${m[1].toUpperCase()}:\\${m[2]?.replaceAll("/", "\\") ?? ""}`;
}

/**
 * pi changed how tool paths are read in 1.11.0, on two counts at once: up to 1.10.x a leading `@` was
 * stripped (`@a` meant `a`) and Unicode spaces were folded into plain ones; from 1.11.0 on both are
 * literal. A plugin cannot know which host is running it — `import.meta.resolve` and a `node_modules`
 * walk both find the *plugin's own* copy of pi, which may be a different version from the executing
 * one — so the guard does not infer: it resolves EVERY reading and guards all of them. That is the safe
 * direction, because the host writes one of them; the cost is a false block when a new `@x` is written
 * while an unrelated `x` exists (see README).
 */
export type PathTarget = {
	/** The reading that produced this path: the path as written, or the pre-1.11 form of it. */
	spelling: string;
	path: string;
};

/** The path maths pi applies to one spelling: no `@` or Unicode-space rewriting left to do. */
export function resolveToolPath(
	input: string,
	cwd: string,
	home: string = homedir(),
	platform: string = process.platform,
): string {
	let p = input;
	if (platform === "win32") p = normalizeWindowsShellPath(p);
	if (p === "~") p = home;
	else if (p.startsWith("~/") || (platform === "win32" && p.startsWith("~\\"))) p = join(home, p.slice(2));
	if (/^file:\/\//.test(p)) {
		try {
			p = fileURLToPath(p);
		} catch {
			/* malformed URL: leave as is; the tool will report it */
		}
	}
	return isAbsolute(p) ? resolve(p) : resolve(cwd, p);
}

/** `input` with its leading `@` dropped, unless that would leave nothing to name. */
function withoutAt(input: string): string {
	return input.startsWith("@") && input.length > 1 ? input.slice(1) : input;
}

/**
 * The spellings the two host generations read `input` as, in that order: pi >= 1.11 reads it literally,
 * pi < 1.11 strips the `@` and folds Unicode spaces into plain ones. One entry when they agree.
 */
export function pathSpellings(input: string): string[] {
	const legacy = withoutAt(input).replace(UNICODE_SPACES, " ");
	return legacy === input ? [input] : [input, legacy];
}

/** Every path `input` may name, the literal reading first, without repeats. */
export function toolPathTargets(
	input: string,
	cwd: string,
	home: string = homedir(),
	platform: string = process.platform,
): PathTarget[] {
	const seen = new Map<string, PathTarget>();
	for (const spelling of pathSpellings(input)) {
		const path = resolveToolPath(spelling, cwd, home, platform);
		if (!seen.has(path)) seen.set(path, { spelling, path });
	}
	return [...seen.values()];
}

/** Every path `input` may name, the literal reading first, without repeats. */
export function toolPathCandidates(
	input: string,
	cwd: string,
	home: string = homedir(),
	platform: string = process.platform,
): string[] {
	return toolPathTargets(input, cwd, home, platform).map((t) => t.path);
}

/**
 * Count lines without loading the file: constant memory, and it stops as soon as `cap` is
 * exceeded. Counts like `wc -l`, plus an unterminated last line. `lines` is exact unless `capped`.
 */
export async function countLinesCapped(path: string, cap: number): Promise<{ lines: number; capped: boolean }> {
	const fh = await open(path, "r");
	try {
		const buf = Buffer.allocUnsafe(64 * 1024);
		let newlines = 0;
		let size = 0;
		let lastByte = 0;
		for (;;) {
			const { bytesRead } = await fh.read(buf, 0, buf.length, null);
			if (bytesRead === 0) break;
			size += bytesRead;
			for (let i = 0; i < bytesRead; i++) if (buf[i] === 10) newlines++;
			lastByte = buf[bytesRead - 1];
			if (newlines > cap) return { lines: cap, capped: true }; // at least `newlines` lines: past the cap
		}
		const lines = size === 0 ? 0 : newlines + (lastByte === 10 ? 0 : 1);
		return lines > cap ? { lines: cap, capped: true } : { lines, capped: false };
	} finally {
		await fh.close();
	}
}

/** Lines counted exactly up to this many beyond the limit; past that the message says "over N". */
const COUNT_HEADROOM = 10_000;

/** Manifest → what to run instead, and a marker that proves a project already exists. */
const SCAFFOLDS: Record<string, { hint: string; exists: string[] }> = {
	"Cargo.toml": { hint: "run `cargo init` / `cargo new`", exists: ["Cargo.toml"] },
	"settings.gradle.kts": {
		hint: "run `android create` or `gradle init`",
		exists: ["settings.gradle.kts", "settings.gradle"],
	},
	"settings.gradle": {
		hint: "run `android create` or `gradle init`",
		exists: ["settings.gradle.kts", "settings.gradle"],
	},
	"package.json": { hint: "run `npm init -y`", exists: ["package.json"] },
};

const SUBCOMMANDS = [
	{ value: "on", label: "on", description: "enable for this session" },
	{ value: "off", label: "off", description: "disable for this session" },
	{ value: "allow ", label: "allow <path>", description: "allow the next full rewrite of <path>" },
];

export default function editFirst(pi: ExtensionAPI) {
	let config: Config = { ...DEFAULTS };
	let enabled = true;
	let blocked = 0;
	// Each entry is one `/edit-first allow` grant: every path the grant may name, consumed as a group.
	const allowed: Set<string>[] = [];

	pi.on("session_start", async () => {
		config = await loadConfig();
		enabled = true;
		blocked = 0;
		allowed.length = 0;
	});

	/**
	 * pi BLOCKS the tool when a `tool_call` handler throws, so a bug here must never
	 * stop legitimate work: any unexpected error means "allow".
	 */
	const guard = async (event: any, ctx: any) => {
		if (!enabled || event.toolName !== "write") return undefined;

		const raw = event.input?.path;
		if (typeof raw !== "string" || raw === "") return undefined;
		// Every path the host may mean by `raw`. A host reads one of them; the guard refuses to guess which.
		const targets = toolPathTargets(raw, ctx.cwd, undefined, undefined);

		// A grant authorises only a write whose every possible target it names: `/allow big.txt` must not
		// cover a write that may also create the separate file `@big.txt`. `/allow @big.txt` names both, so
		// it does cover a later unambiguous `big.txt` write.
		const grant = allowed.findIndex((group) => targets.every((t) => group.has(t.path)));
		if (grant !== -1) {
			// One-shot, and only once it is spent: a write it does not cover leaves it in place. Taking the
			// whole group keeps the other spelling of the same file from lingering as a second licence.
			allowed.splice(grant, 1);
			return undefined;
		}

		// `ignore` is judged per reading: ignoring `big.txt` must not exempt a large literal `@big.txt`.
		const checked = targets.filter(
			(t) => !matchesIgnore(t.spelling, config.ignore) && !matchesIgnore(relative(resolve(ctx.cwd), t.path), config.ignore),
		);
		if (checked.length === 0) return undefined;

		const deny = (reason: string) => {
			blocked++;
			if (ctx.hasUI) ctx.ui.notify(`edit-first: blocked write to ${raw}`, "warning");
			return { block: true as const, reason };
		};

		for (const target of checked) {
			if (!existsSync(target.path)) continue;
			let count: { lines: number; capped: boolean };
			try {
				count = await countLinesCapped(target.path, config.maxWriteLines + COUNT_HEADROOM);
			} catch {
				continue; // unreadable here: fail open for this reading, but the others are still checked
			}
			if (count.lines > config.maxWriteLines) {
				const size = count.capped ? `over ${count.lines} lines` : `${count.lines} lines`;
				const named = target.spelling === raw ? `"${raw}"` : `"${raw}" (that is ${target.path})`;
				return deny(
					`${named} exists (${size}). Do not rewrite whole files: use the edit tool with small targeted replacements. ` +
						`If a full rewrite is truly required, ask the user to run /edit-first allow ${raw}.`,
				);
			}
		}

		if (config.scaffold) {
			for (const target of checked) {
				if (existsSync(target.path)) continue;
				const scaffold = SCAFFOLDS[basename(target.path)];
				if (!scaffold || dirname(target.path) !== resolve(ctx.cwd)) continue;
				const hasProject = scaffold.exists.some((f) => existsSync(join(dirname(target.path), f)));
				if (!hasProject) {
					return deny(
						`No project here yet. Do not hand-write ${basename(target.path)}: ${scaffold.hint}, then fill in the logic.`,
					);
				}
			}
		}
		return undefined;
	};

	pi.on("tool_call", async (event, ctx) => {
		try {
			return await guard(event, ctx);
		} catch {
			return undefined;
		}
	});

	pi.registerCommand("edit-first", {
		description: "Status, on/off, or `allow <path>` for pi-edit-first",
		getArgumentCompletions: (prefix: string) => {
			const items = SUBCOMMANDS.filter((s) => s.value.startsWith(prefix.trimStart()));
			return items.length > 0 ? items : null;
		},
		handler: async (args, ctx) => {
			const text = (args ?? "").trim();
			const cmd = text.split(/\s+/, 1)[0];
			const rest = text.slice(cmd.length).trim(); // keep the path verbatim (inner spaces intact)
			if (cmd === "off") enabled = false;
			else if (cmd === "on") enabled = true;
			else if (cmd === "allow" && rest !== "") {
				// One grant covering every reading of that path, so it holds whichever way the host reads it,
				// and it is spent as a whole by the first write it covers. Repeating the same command adds
				// nothing, exactly like the single set this used to be.
				const group = new Set(toolPathCandidates(rest, ctx.cwd, undefined, undefined));
				const already = allowed.some((g) => g.size === group.size && [...group].every((p) => g.has(p)));
				if (!already) allowed.push(group);
				ctx.ui.notify(`edit-first: the next full rewrite of ${rest} is allowed`, "info");
				return;
			}
			const usage = cmd === "" || cmd === "on" || cmd === "off" ? "" : " · usage: /edit-first [on|off|allow <path>]";
			const pending = allowed.length > 0 ? ` · allowed=${allowed.length}` : "";
			ctx.ui.notify(
				`edit-first: ${enabled ? "on" : "off"} · maxWriteLines=${config.maxWriteLines} · scaffold=${config.scaffold} · blocked=${blocked}${pending}${usage}`,
				"info",
			);
		},
	});
}
