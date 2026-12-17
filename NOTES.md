# Notes

Judged-text contest: main.ts writes the program text to /output/entry.txt (674 chars, under the 1000-char gate). The judged main.mjs reads /input/<id>.in, splits lines, drops one trailing empty line, keeps the header once and first occurrences of data rows via a Set, and writes /output/<id>.out with a trailing newline. Verified locally on a duplicate-rows case.
