import * as readline from "node:readline";
const quiet = process.argv.includes("-q");
const rl = readline.createInterface({ input: process.stdin });
for await (const line of rl) {
  const [pane, html = ""] = line.split(",");
  if (!pane) continue;
  const count = (html.match(/<meta\b/gi) ?? []).length;
  console.log(`pane_meta_tags{pane="${pane}"} ${count}`);
  if (!quiet) console.error(`scanned ${pane}`);
}