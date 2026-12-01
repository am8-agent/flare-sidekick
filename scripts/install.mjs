import { access, copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

const vault = process.argv[2] ?? process.env.OBSIDIAN_VAULT;

if (!vault) {
	console.error("Usage: npm run install:vault -- /path/to/vault");
	process.exit(1);
}

const destination = path.join(vault, ".obsidian", "plugins", "flare-voice-notes");
await mkdir(destination, { recursive: true });

for (const file of ["main.js", "manifest.json", "versions.json"]) {
	try {
		await access(file);
	} catch {
		if (file === "main.js") {
			console.error("main.js is missing. Run npm run build first.");
			process.exit(1);
		}
		continue;
	}
	await copyFile(file, path.join(destination, file));
}

console.log(`Copied Flare Voice Notes into ${destination}`);
console.log("Reload Obsidian, then enable it in Settings, Community plugins.");
