// The Office One-Liner Open — entry runner (tahap 1: pondasi & kontrak I/O)
// Membaca entry.txt dari repo lalu menulisnya ke /output/entry.txt untuk grader.
// Ditulis fresh di sesi build terekam ini; API Node saja.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Lokasi repo diturunkan dari URL modul ini, bukan dari cwd/argv.
const repoDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(repoDir, "entry.txt");

// Baca entry apa adanya (UTF-8, tanpa mengubah isi atau menambah newline).
function readEntry(): string {
  return readFileSync(entryPath, "utf8");
}

import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// Grader menyediakan /output sebagai bind-mount; lokal pakai ./output.
function resolveOutputDir(): string {
  if (existsSync("/output")) return "/output";
  const local = join(repoDir, "output");
  mkdirSync(local, { recursive: true });
  return local;
}

// Tulis byte-identik: apa yang dibaca, itu yang ditulis.
function writeEntry(text: string): string {
  const outDir = resolveOutputDir();
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

// Gate bounty: teks UTF-8 1-280 karakter, satu baris, bukan whitespace saja.
function validateGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate: panjang ${text.length} di luar 1-280 karakter`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry kosong / whitespace saja");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry harus satu baris");
  }
}

const entry = readEntry();
validateGate(entry);
const written = writeEntry(entry);
console.log(`wrote ${written} (${entry.length} chars)`);
