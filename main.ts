import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by recipe built only from the public notes:
// blackcurrant + pear; iris + jasmine + orange blossom;
// praline + vanilla + patchouli + tonka bean.
const entry: string = [
  "La Vie Est Belle-Inspired Kitchen Perfume (30g)",
  "Weigh: jojoba oil 12g; pear oil 2g; blackcurrant oil 2g; iris oil 3g; jasmine oil 2g; orange blossom oil 1g; praline accord 3g; vanilla oil 2g; patchouli oil 1.5g; tonka bean oil 1.5g. Total: 30g.",
  "1) Add jojoba to a clean glass bottle. 2) Add base, heart, then top oils. 3) Cap and roll gently for 1 minute. 4) Rest in a dark, cool place 7 days, rolling daily. 5) Rest 48 hours more, then use sparingly.",
  "Safety: Patch-test a drop on your inner elbow and wait 24 hours before wearing.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
