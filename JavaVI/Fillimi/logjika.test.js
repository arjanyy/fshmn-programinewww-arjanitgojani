import test from "node:test";
import assert from "node:assert/strict";
import { llogarit } from "./logjika.js";

const refuzohet = (...args) => {
  const r = llogarit(...args);
  assert.equal(r.ok, false);
  assert.equal(typeof r.error, "string");
  assert.ok(r.error.length > 0);
};

test("normal: brenda buxhetit me mbetje", () => {
  assert.deepEqual(llogarit(3, 2, 20), { ok: true, total: 6, mbetja: 14, brenda: true });
});

test("kufi: total === buxhet është brenda (rasti 1)", () => {
  assert.deepEqual(llogarit(4, 5, 20), { ok: true, total: 20, mbetja: 0, brenda: true });
});

test("kufi: gabimi i pikës lundruese 0.1*3 vs 0.3 (rasti 3)", () => {
  assert.notEqual(0.1 * 3, 0.3); // problemi që zgjidhim
  assert.deepEqual(llogarit(0.1, 3, 0.3), { ok: true, total: 0.3, mbetja: 0, brenda: true });
});

test("kufi: çmim 0 është valid; persona 1 dhe 5 janë kufijtë", () => {
  assert.deepEqual(llogarit(0, 3, 0), { ok: true, total: 0, mbetja: 0, brenda: true });
  assert.equal(llogarit(2, 1, 10).ok, true);
  assert.equal(llogarit(2, 5, 10).ok, true);
});

test("tejkalim: mbetja negative dhe brenda false (rasti 2)", () => {
  assert.deepEqual(llogarit(4.5, 5, 20), { ok: true, total: 22.5, mbetja: -2.5, brenda: false });
});

test("tejkalim me një cent", () => {
  const r = llogarit(4.01, 5, 20);
  assert.equal(r.brenda, false);
  assert.equal(r.mbetja, -0.05);
});

test("hyrje negative refuzohen", () => {
  refuzohet(-1, 2, 20);
  refuzohet(4, 2, -20);
});

test("NaN dhe Infinity refuzohen", () => {
  refuzohet(NaN, 2, 20);
  refuzohet(4, NaN, 20);
  refuzohet(4, 2, NaN);
  refuzohet(Infinity, 2, 20);
  refuzohet(4, 2, -Infinity);
});

test("persona jashtë 1–5 ose jo e plotë refuzohet", () => {
  refuzohet(4, 0, 20);
  refuzohet(4, 6, 20);
  refuzohet(4, 2.5, 20);
  refuzohet(4, -1, 20);
});

test("tipet e gabuara refuzohen: string, null, undefined, boolean", () => {
  refuzohet("4", 2, 20);
  refuzohet(4, "2", 20);
  refuzohet(4, 2, "20");
  refuzohet(null, 2, 20);
  refuzohet(4, undefined, 20);
  refuzohet(true, 2, 20);
});

test("vlera shumë e madhe refuzohet", () => {
  refuzohet(Number.MAX_VALUE, 2, 20);
});
