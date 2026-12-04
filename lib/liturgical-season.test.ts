import assert from "node:assert/strict";
import test from "node:test";
import { describeLiturgicalCelebration, getLiturgicalSeasonByDate } from "./liturgical-season.ts";

test("tempo litúrgico pela data segue o calendário do Brasil", () => {
  const cases: Array<[string, string]> = [
    ["2026-11-28", "Tempo Comum"],
    ["2026-11-29", "Tempo do Advento"],
    ["2026-12-03", "Tempo do Advento"],
    ["2026-12-08", "Tempo do Advento"],
    ["2026-12-12", "Tempo do Advento"],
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

test("selo de tempo litúrgico segue a data mesmo quando o título não nomeia o tempo", () => {
  const cases: Array<[string, string, string]> = [
    ["São Francisco Xavier, presbítero - Memória | Quinta-feira", "2026-12-03", "Tempo do Advento"],
    ["Imaculada Conceição da Bem-aventurada Virgem Maria | Solenidade | Terça-feira", "2026-12-08", "Tempo do Advento"],
    ["Bem-aventurada Virgem Maria de Guadalupe, Padroeira principal da América - Festa | Sábado", "2026-12-12", "Tempo do Advento"],
    ["Natal de Nosso Senhor Jesus Cristo - Solenidade | Sexta-feira", "2026-12-25", "Tempo do Natal"],
    ["Batismo do Senhor | Festa | Domingo", "2027-01-10", "Tempo do Natal"],
    ["1ª Semana do Tempo Comum | Segunda-feira", "2027-01-11", "Tempo Comum"],
    ["Quarta-feira de Cinzas", "2027-02-10", "Tempo da Quaresma"],
    ["Domingo de Ramos da Paixão do Senhor", "2027-03-21", "Tempo da Quaresma"],
    ["Sexta-feira Santa", "2027-03-26", "Tríduo Pascal"],
    ["Domingo da Páscoa na Ressurreição do Senhor - Solenidade", "2027-03-28", "Tempo Pascal"],
  ];
  for (const [title, iso, season] of cases) {
    assert.equal(describeLiturgicalCelebration(title, iso).season, season, `${iso} ${title}`);
  }
  assert.equal(describeLiturgicalCelebration("1ª Semana do Tempo Comum | Segunda-feira", "2027-01-11").color, "Verde");
});
