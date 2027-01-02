// The host's path identity. pi 1.11.0 changed two things at once: a leading `@` stopped being an alias
// (`@a` meant `a`, now it names a file called `@a`) and Unicode spaces stopped being folded into plain
// ones. A plugin cannot prove which pi is executing it — every resolver finds the plugin's OWN copy of pi
// — so the guard never infers: it resolves both readings and guards both. These tests pin that down,
// including the two ways a multi-reading guard can go wrong (an ignore rule, or a one-shot grant, that
// covers one reading and leaves the other open).
import { describe, it, expect, beforeEach, afterEach } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import editFirst, {
	pathSpellings,
	resolveToolPath,
	toolPathCandidates,
	toolPathTargets,
} from "../extensions/edit-first.ts";

const lines = (n: number) => Array.from({ length: n }, (_, i) => `line ${i + 1}`).join("\n");

describe("pathSpellings", () => {
	it("offers the literal reading and the pre-1.11 reading, in that order", () => {
		expect(pathSpellings("@a.ts")).toEqual(["@a.ts", "a.ts"]);
		expect(pathSpellings("@dir/a.ts")).toEqual(["@dir/a.ts", "dir/a.ts"]);
		expect(pathSpellings("@~/x")).toEqual(["@~/x", "~/x"]);
	});

	it("collapses to one reading when they agree", () => {
		expect(pathSpellings("a.ts")).toEqual(["a.ts"]);
		expect(pathSpellings("@")).toEqual(["@"]); // a bare @ names nothing: never resolve ""
	});

	it("folds Unicode spaces in the pre-1.11 reading only", () => {
		expect(pathSpellings("a\u00A0b.ts")).toEqual(["a\u00A0b.ts", "a b.ts"]);
		expect(pathSpellings("@a\u3000b.ts")).toEqual(["@a\u3000b.ts", "a b.ts"]);
	});
});

describe("toolPathTargets and toolPathCandidates", () => {
	const cwd = "/work/proj";
	const home = "/home/u";

	it("resolves every reading, literal first, keeping the spelling that produced each", () => {
		expect(toolPathTargets("@big.txt", cwd, home, "linux")).toEqual([
			{ spelling: "@big.txt", path: resolve(cwd, "@big.txt") },
			{ spelling: "big.txt", path: resolve(cwd, "big.txt") },
		]);
		expect(toolPathCandidates("@big.txt", cwd, home, "linux")).toEqual([
			resolve(cwd, "@big.txt"),
			resolve(cwd, "big.txt"),
		]);
	});

	it("has one candidate for a path without an alias, and expands ~ per reading", () => {
		expect(toolPathCandidates("big.txt", cwd, home, "linux")).toEqual([resolve(cwd, "big.txt")]);
		expect(toolPathCandidates("@~/x", cwd, home, "linux")).toEqual([
			resolve(cwd, "@~/x"), // literal: pi 1.11+ does not expand ~ behind an @
			resolve(home, "x"), // pre-1.11: the @ is dropped, then ~ expands
		]);
	});

	it("drops a repeat when both readings land on the same path", () => {
		// "@/abs/a.ts" and its stripped form resolve differently, but "@" alone and "" do not exist;
		// two spellings that name the same place still yield one candidate.
		expect(toolPathCandidates("@a.ts", cwd, home, "linux")).toHaveLength(2);
		expect(toolPathCandidates("./a.ts", cwd, home, "linux")).toEqual([resolve(cwd, "a.ts")]);
	});

	it("resolves the maths of one spelling with no rewriting left", () => {
		expect(resolveToolPath("~/x", cwd, home, "linux")).toBe(resolve(home, "x"));
		expect(resolveToolPath("@a.ts", cwd, home, "linux")).toBe(resolve(cwd, "@a.ts")); // literal: not stripped here
	});
});

describe("the guard never trusts the plugin's own copy of pi", () => {
	let work: string;
	let agent: string;
	let handlers: Record<string, Function>;
	let command: any;
	let notes: string[];
	let prev: string | undefined;
	const ctx = (hasUI = true) => ({ cwd: work, hasUI, ui: { notify: (m: string) => notes.push(m) } });
	const call = (input: any) => handlers.tool_call({ toolName: "write", input: { content: "x", ...input } }, ctx());

	const boot = async (config?: Record<string, unknown>) => {
		if (config) writeFileSync(join(agent, "edit-first.json"), JSON.stringify(config));
		handlers = {};
		command = undefined;
		editFirst({ on: (e: string, f: Function) => (handlers[e] = f), registerCommand: (_: string, c: any) => (command = c) } as any);
		await handlers.session_start();
	};

	beforeEach(() => {
		work = mkdtempSync(join(tmpdir(), "pi-ident-work-"));
		agent = mkdtempSync(join(tmpdir(), "pi-ident-agent-"));
		prev = process.env.PI_CODING_AGENT_DIR;
		process.env.PI_CODING_AGENT_DIR = agent;
		notes = [];
	});

	afterEach(() => {
		if (prev === undefined) delete process.env.PI_CODING_AGENT_DIR;
		else process.env.PI_CODING_AGENT_DIR = prev;
		rmSync(work, { recursive: true, force: true });
		rmSync(agent, { recursive: true, force: true });
	});

	it("blocks the pre-1.11 reading even though the pi installed here is 1.12", async () => {
		// The exact trap: this checkout's node_modules holds pi 1.12 (where @big.txt is its own file), but a
		// globally running pi 1.10 would strip the @ and overwrite big.txt. Sniffing the local package would
		// pick "literal" and let that overwrite through; the guard checks both and blocks.
		const hostVersion = JSON.parse(
			readFileSync(join(import.meta.dir, "..", "node_modules", "@earendil-works", "pi-coding-agent", "package.json"), "utf8"),
		).version as string;
		expect(hostVersion.startsWith("1.12")).toBe(true);

		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		expect((await call({ path: "@big.txt" }))?.block).toBe(true);

		// Documented false positive: on that 1.12 host "@big.txt" would be a new file, and it is still blocked
		// while an unrelated large big.txt exists. The reason says which file it is about.
		const res = await call({ path: "@big.txt" });
		expect(res?.reason).toContain(`(that is ${join(work, "big.txt")})`);
	});

	it("blocks the literal reading too, when only a large @big.txt exists", async () => {
		writeFileSync(join(work, "@big.txt"), lines(300));
		await boot();
		expect((await call({ path: "@big.txt" }))?.block).toBe(true);
	});

	it("blocks when both readings exist and both are large", async () => {
		writeFileSync(join(work, "@big.txt"), lines(300));
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		expect((await call({ path: "@big.txt" }))?.block).toBe(true);
		expect((await call({ path: "big.txt" }))?.block).toBe(true);
	});

	it("allows a genuinely new file, whatever it is called", async () => {
		writeFileSync(join(work, "small.txt"), lines(3));
		await boot();
		expect(await call({ path: "@new.txt" })).toBeUndefined();
		expect(await call({ path: "@small.txt" })).toBeUndefined(); // small.txt is small; this is a new name
		expect(await call({ path: "small.txt" })).toBeUndefined();
	});

	it("judges `ignore` per reading: ignoring big.txt does NOT exempt a large literal @big.txt", async () => {
		writeFileSync(join(work, "@big.txt"), lines(300)); // @big.txt is large, big.txt does not exist
		await boot({ ignore: ["big.txt"] });
		expect((await call({ path: "@big.txt" }))?.block).toBe(true); // the ignored name is a different file
	});

	it("judges `ignore` per reading: ignoring @big.txt does NOT exempt a large big.txt", async () => {
		writeFileSync(join(work, "big.txt"), lines(300)); // the reverse of the case above
		await boot({ ignore: ["@big.txt"] });
		expect((await call({ path: "@big.txt" }))?.block).toBe(true);
	});

	it("still exempts the file that is actually ignored", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot({ ignore: ["big.txt"] });
		expect(await call({ path: "big.txt" })).toBeUndefined();
	});

	it("spends a grant as one group: allow @big.txt, write big.txt, then @big.txt is blocked again", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		writeFileSync(join(work, "@big.txt"), lines(300));
		await boot();
		await command.handler("allow @big.txt", ctx());
		expect(await call({ path: "big.txt" })).toBeUndefined(); // the grant covers this file, whichever spelling
		expect((await call({ path: "@big.txt" }))?.block).toBe(true); // and it is gone: no second licence left behind
	});

	it("spends a grant as one group: allow @big.txt, write @big.txt, then big.txt is blocked again", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		writeFileSync(join(work, "@big.txt"), lines(300));
		await boot();
		await command.handler("allow @big.txt", ctx());
		expect(await call({ path: "@big.txt" })).toBeUndefined();
		expect((await call({ path: "big.txt" }))?.block).toBe(true);
	});

	it("a grant only covers a write it names completely: allow big.txt does NOT authorise @big.txt", async () => {
		writeFileSync(join(work, "@big.txt"), lines(300)); // the literal file is large
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		await command.handler("allow big.txt", ctx());
		// Writing @big.txt could create/overwrite the separate literal file, which the grant never named.
		expect((await call({ path: "@big.txt" }))?.block).toBe(true);
		// ... and the grant survives that refusal, still covering what it did name.
		expect(await call({ path: "big.txt" })).toBeUndefined();
		expect((await call({ path: "big.txt" }))?.block).toBe(true); // spent by that one write
	});

	it("the converse holds: allow @big.txt covers a later unambiguous big.txt write", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		await command.handler("allow @big.txt", ctx()); // names both readings
		expect(await call({ path: "big.txt" })).toBeUndefined(); // its every target is named
		expect((await call({ path: "big.txt" }))?.block).toBe(true);
	});

	it("repeating the same allow command does not stack a second grant", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		await command.handler("allow big.txt", ctx());
		await command.handler("allow big.txt", ctx());
		await command.handler("", ctx());
		expect(notes.some((n) => n.includes("allowed=1"))).toBe(true); // one grant, not two
		expect(await call({ path: "big.txt" })).toBeUndefined();
		expect((await call({ path: "big.txt" }))?.block).toBe(true); // and only one write was ever authorised
	});

	it("does not let a spent grant open an unrelated file sharing the leftover spelling", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		await command.handler("allow @big.txt", ctx()); // names @big.txt and big.txt
		expect(await call({ path: "big.txt" })).toBeUndefined(); // spends the grant
		writeFileSync(join(work, "@other.txt"), lines(300));
		expect((await call({ path: "@other.txt" }))?.block).toBe(true); // nothing else was authorised
	});

	it("applies the scaffold guard to either reading, and still allows a real project", async () => {
		await boot();
		expect((await call({ path: "@Cargo.toml" }))?.block).toBe(true); // pre-1.11 reads this as Cargo.toml
		expect((await call({ path: "Cargo.toml" }))?.block).toBe(true);
		writeFileSync(join(work, "settings.gradle.kts"), "// project\n");
		expect(await call({ path: "settings.gradle" })).toBeUndefined(); // a project exists: no scaffold advice
	});

	it("fails open for a reading it cannot read, but still blocks on the readable one", async () => {
		// A directory opens but cannot be read as lines: a deterministic read error, root or not.
		mkdirSync(join(work, "@big.txt"));
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		expect((await call({ path: "@big.txt" }))?.block).toBe(true); // the readable reading blocks it
	});

	it("fails open when every reading it has exists but cannot be read", async () => {
		mkdirSync(join(work, "big.txt")); // no @big.txt at all, and big.txt cannot be counted
		await boot();
		expect(await call({ path: "@big.txt" })).toBeUndefined(); // nothing readable to judge: allow
	});

	it("never blocks a plain path it has nothing to say about", async () => {
		writeFileSync(join(work, "small.txt"), lines(3));
		await boot();
		expect(await call({ path: "small.txt" })).toBeUndefined();
	});

	it("keeps the status line honest about pending grants", async () => {
		writeFileSync(join(work, "big.txt"), lines(300));
		await boot();
		await command.handler("allow big.txt", ctx());
		await command.handler("", ctx());
		expect(notes.some((n) => n.includes("allowed=1"))).toBe(true);
	});
});

describe("the guard's readings cover the host's own resolver", () => {
	const PI = join(import.meta.dir, "..", "node_modules", "@earendil-works", "pi-coding-agent", "dist", "core", "tools", "path-utils.js");

	it("pi's resolveToCwd always lands on one of the paths the guard checks", async () => {
		const { resolveToCwd } = (await import(PI)) as { resolveToCwd: (p: string, cwd: string) => string };
		const cwd = mkdtempSync(join(tmpdir(), "pi-identity-"));
		const inputs = [
			"a.ts", "dir/a.ts", "./a.ts", "../a.ts", "/abs/a.ts", "@a.ts", "@dir/a.ts", "@/abs/a.ts", "~", "~/x", "@~/x",
			"~other/x", "a\u00A0b.ts", "a\u202Fb.ts", "@a\u3000b.ts", "dir//a.ts", "dir/../a.ts", "",
		];
		for (const input of inputs) {
			// Whatever pi does — literal or the pre-1.11 reading — the guard checks that path.
			expect(toolPathCandidates(input, cwd, homedir(), process.platform), JSON.stringify(input)).toContain(
				resolveToCwd(input, cwd),
			);
		}
		rmSync(cwd, { recursive: true, force: true });
	});

	it("covers the pre-1.11 reading a newer plugin-local pi would not show", () => {
		// A 1.10 host resolves "@a.ts" to a.ts; this repo's own pi (1.12) resolves it to "@a.ts". Both are
		// checked, so neither host can be surprised.
		const cwd = mkdtempSync(join(tmpdir(), "pi-identity2-"));
		expect(toolPathCandidates("@a.ts", cwd, homedir(), process.platform)).toEqual([
			resolve(cwd, "@a.ts"),
			resolve(cwd, "a.ts"),
		]);
		expect(existsSync(cwd)).toBe(true);
		rmSync(cwd, { recursive: true, force: true });
	});
});
