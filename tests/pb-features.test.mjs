import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const PB = require("../js/pb-features.js");

test("encode/decode roundtrip com unicode e variaveis", async () => {
  const state = { title: "Olá {{tema}}", objective: "Fale de Brasília", n: 42 };
  const code = await PB.encodeState(state);
  assert.ok(code.startsWith("v1"));
  assert.deepEqual(await PB.decodeState(code), state);
});

test("extractVars únicos em ordem", () => {
  assert.deepEqual(PB.extractVars("a {{tema}} b {{idioma}} {{tema}}"), ["tema", "idioma"]);
});

test("extractVars ignora nome com espaço interno", () => {
  assert.deepEqual(PB.extractVars("{{meu nome}} {{ok}}"), ["ok"]);
});

test("applyVars substitui e preserva faltantes", () => {
  assert.equal(PB.applyVars("x {{tema}} {{falta}}", { tema: "robots" }), "x robots {{falta}}");
});

test("historico desfazer e refazer", () => {
  const h = PB.createHistory({ a: 1 });
  h.push({ a: 2 });
  h.push({ a: 3 });
  assert.equal(h.canUndo(), true);
  assert.deepEqual(h.undo(), { a: 2 });
  assert.deepEqual(h.undo(), { a: 1 });
  assert.equal(h.canUndo(), false);
  assert.deepEqual(h.redo(), { a: 2 });
});

test("estimateTokens heuristica", () => {
  assert.equal(PB.estimateTokens(""), 0);
  assert.equal(PB.estimateTokens("12345678"), 2);
});