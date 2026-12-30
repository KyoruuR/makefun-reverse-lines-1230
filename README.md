# makefun-reverse-lines-1230

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/KyoruuR/makefun-reverse-lines-1230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/KyoruuR/makefun-reverse-lines-1230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the lines of a file byte for byte: only LF ends a line, so carriage returns, NULs, byte-order marks, trailing blanks and multibyte characters stay exactly where their line puts them. A trailing LF ends the last line without starting an extra empty one, and a final line with no LF gains one. The whole file is read as one Buffer, line-start offsets are found with native indexOf scans, and the answer is assembled in a single preallocated Buffer copied line by line in reverse — no text decoding anywhere, so nothing can be normalised, trimmed or dropped. It reads the one .in file in MAKEFUN_INPUT_DIR (falling back to /input) and writes the matching .out file in MAKEFUN_OUTPUT_DIR (falling back to /output), synchronously, before the program ends.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=v0h9d5k6&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
