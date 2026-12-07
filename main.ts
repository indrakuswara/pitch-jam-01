import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one original game pitch in exactly four lines.
// Written byte-for-byte to /output/entry.txt, exactly as in entry.txt.
const PITCH =
  "Name: Last Shift at the Lighthouse\n" +
  "Hook: You are the last keeper of a lighthouse guiding ships that should not exist.\n" +
  "Core loop: In the first 30 seconds you light the lamp, choose which ship to guide, and decide which warning to ignore.\n" +
  "Why replay: Every run reshuffles the ships, the fog, and the warnings, so no two nights end the same way.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
