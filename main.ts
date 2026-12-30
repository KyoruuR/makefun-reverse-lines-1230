// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte (CR, NUL, BOM bytes,
// multibyte UTF-8 sequences, trailing blanks) stays inside its line.
// A trailing LF ends the last line and does not start an extra empty one;
// a final line without LF still counts and gains one in the output.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const listing = readdirSync(inputDir);
const inFiles = listing.filter((n) => n.endsWith(".in"));
const name = inFiles.length === 1 ? inFiles[0] : listing[0];
const id = name.endsWith(".in") ? name.slice(0, -3) : name;

const data = readFileSync(join(inputDir, name));

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, id + ".out");

if (data.length === 0) {
  writeFileSync(outPath, data);
} else {
  const endsWithLf = data[data.length - 1] === 10;
  // Start offset of every line. A LF starts a new line only when at
  // least one byte follows it; the LF at the very end just ends the
  // last line.
  const starts: number[] = [0];
  let pos = data.indexOf(10, 0);
  while (pos !== -1) {
    if (pos + 1 < data.length) starts.push(pos + 1);
    pos = data.indexOf(10, pos + 1);
  }

  // allocUnsafe is safe here: the loop below writes every byte of out
  // exactly once (each line's bytes plus its LF), so nothing uninitialised
  // can reach the output file. The answer is the input's length, or one
  // byte longer when the input's last line had no LF of its own.
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));
  let writePos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithLf
          ? data.length - 1
          : data.length;
    if (end > start) {
      data.copy(out, writePos, start, end);
      writePos += end - start;
    }
    out[writePos++] = 10;
  }
  writeFileSync(outPath, out);
}
