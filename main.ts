// A dying battery gives the confession its deadline, so the joke needs no setup beyond that number.
// The crowded browser turns an everyday habit into the machine's ignored distress signal.
// Ending on one more tab lands the betrayal last, which is where the laugh should sit.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Battery at 1%: your 47 tabs were my cry for help, and you answered with tab 48.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
// Rain on the window, tea gone cold, the house listening to itself.
