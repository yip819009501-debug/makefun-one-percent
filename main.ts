import * as fs from "node:fs";
const line = "You ignored me at 20%, at 10%, at 5% — so at 1% I did the only honest thing left: I closed your unsaved document and died mid-sentence, like a poet.";
fs.writeFileSync("/output/entry.txt", line);
console.log("entry:", line);
