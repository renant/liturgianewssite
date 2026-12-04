import assert from "node:assert/strict";
import test from "node:test";
import { getLiturgicalSeasonByDate } from "./liturgical-season.ts";

test("tempo litúrgico pela data segue o calendário do Brasil", () => {
  const cases: Array<[string, string]> = [
    ["2026-11-28", "Tempo Comum"],
    ["2026-11-29", "Tempo do Advento"],
    ["2026-12-03", "Tempo do Advento"],
    ["2026-12-08", "Tempo do Advento"],
    ["2026-12-24", "Tempo do Advento"],
    ["2026-12-25", "Tempo do Natal"],
    ["2027-01-10", "Tempo do Natal"],
    ["2027-01-11", "Tempo Comum"],
    ["2027-02-09", "Tempo Comum"],
    ["2027-02-10", "Tempo da Quaresma"],
    ["2027-03-25", "Tempo da Quaresma"],
    ["2027-03-26", "Tríduo Pascal"],
    ["2027-03-28", "Tempo Pascal"],
    ["2027-05-16", "Tempo Pascal"],
    ["2027-05-17", "Tempo Comum"],
    // Epifania no domingo 02/01/2028, Batismo do Senhor em 09/01/2028
    ["2028-01-09", "Tempo do Natal"],
    ["2028-01-10", "Tempo Comum"],
    // Epifania em 07/01/2029, Batismo do Senhor na segunda-feira 08/01/2029
    ["2029-01-08", "Tempo do Natal"],
    ["2029-01-09", "Tempo Comum"],
  ];
  for (const [iso, season] of cases) assert.equal(getLiturgicalSeasonByDate(iso), season, iso);
});
