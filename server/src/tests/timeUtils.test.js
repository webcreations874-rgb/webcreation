import test from "node:test";
import assert from "node:assert/strict";
import { isValidTimeInput, normalizeTimeInput } from "../utils/timeUtils.js";

test("normalizeTimeInput normalizes 24h and 12h times into hh:mm AM/PM", () => {
  assert.equal(normalizeTimeInput("00:42"), "12:42 AM");
  assert.equal(normalizeTimeInput("12:42 am"), "12:42 AM");
  assert.equal(normalizeTimeInput("15:05"), "03:05 PM");
  assert.equal(normalizeTimeInput("9:05 pm"), "09:05 PM");
  assert.equal(normalizeTimeInput("12:00"), "12:00 PM");
  assert.equal(normalizeTimeInput(""), "");
  assert.equal(normalizeTimeInput("   "), "");
});

test("isValidTimeInput accepts valid times and rejects invalid ones", () => {
  assert.equal(isValidTimeInput("12:42 AM"), true);
  assert.equal(isValidTimeInput("00:42"), true);
  assert.equal(isValidTimeInput(""), true);
  assert.equal(isValidTimeInput("25:00"), false);
  assert.equal(isValidTimeInput("13:15 PM"), false);
  assert.equal(isValidTimeInput("abc"), false);
});
