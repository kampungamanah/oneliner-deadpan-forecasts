// oneliner-deadpan-forecasts — main.ts
//
// Nulbar does not exist, but its weather desk takes itself very seriously.
// Today's bulletin: the rain is coming in sideways, briskly, and the
// umbrellas have already given up. The puddles, meanwhile, have taken the
// matter further and lodged a formal complaint.
//
// The program's only job is to place that one forecast line into
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) exactly as written:
// no trailing newline, no extra whitespace, nothing after the full stop.

import { mkdirSync, writeFileSync } from "node:fs";

const CITY = "Nulbar";
const RAINFALL_MM = 12;
const WIND_KMH = 40;

function describeRainfall(): string {
  // Spell the measurement out the way a bulletin would: amount first,
  // then direction, then speed — no abbreviations anywhere.
  const parts = [
    `${RAINFALL_MM} millimetres of rain`,
    "falling sideways",
    `at ${WIND_KMH} kilometres an hour`,
  ];
  return parts.join(" ");
}

function deadpanForecast(): string {
  const rain = describeRainfall();
  return `In ${CITY}, expect ${rain}; umbrellas are useless, and the puddles have filed a complaint.`;
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return `${dir}/entry.txt`;
}

const line = deadpanForecast();
writeFileSync(outputPath(), line, "utf8");
