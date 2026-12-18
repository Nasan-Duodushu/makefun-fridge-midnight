import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const verdict =
  "At midnight the fridge becomes a tiny, humming courtroom, and the expired yogurt is already testifying that I knew exactly what I was doing.";
if (verdict.length > 280) throw new Error("entry exceeds 280 characters");

const destination = "/output/entry.txt";
await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, verdict + "\n", "utf8");
console.log(`${verdict.length} characters: ${verdict}`);
