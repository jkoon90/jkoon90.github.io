import assert from "node:assert/strict";
import { test } from "node:test";
import { dialogReducer, initialDialogState } from "./dialog-state.ts";

const open = (id: string, text: string) =>
  ({ type: "open", id, speaker: `speaker-${id}`, text }) as const;

test("open resets shown to 0", () => {
  let state = dialogReducer(initialDialogState, open("c01", "안녕"));
  assert.equal(state.activeId, "c01");
  assert.equal(state.speaker, "speaker-c01");
  assert.equal(state.text, "안녕");
  assert.equal(state.shown, 0);

  state = dialogReducer(state, { type: "tick" });
  state = dialogReducer(state, { type: "tick" });
  assert.equal(state.shown, 2);

  state = dialogReducer(state, open("c02", "반가워요"));
  assert.equal(state.activeId, "c02");
  assert.equal(state.text, "반가워요");
  assert.equal(state.shown, 0);
});

test("tick increments until text length, then stops", () => {
  let state = dialogReducer(initialDialogState, open("c01", "abc"));
  for (let i = 0; i < 10; i++) state = dialogReducer(state, { type: "tick" });
  assert.equal(state.shown, 3);

  // 닫힌 상태에서 tick은 아무것도 바꾸지 않는다.
  assert.deepEqual(
    dialogReducer(initialDialogState, { type: "tick" }),
    initialDialogState,
  );
});

test("skip sets shown to text length and keeps it open", () => {
  let state = dialogReducer(initialDialogState, open("c03", "hello"));
  state = dialogReducer(state, { type: "skip" });
  assert.equal(state.shown, 5);
  assert.equal(state.activeId, "c03");
  assert.equal(state.text, "hello");
});

test("close clears activeId and text", () => {
  let state = dialogReducer(initialDialogState, open("c04", "hello"));
  state = dialogReducer(state, { type: "close" });
  assert.equal(state.activeId, null);
  assert.equal(state.speaker, null);
  assert.equal(state.text, null);
  assert.equal(state.shown, 0);
});
