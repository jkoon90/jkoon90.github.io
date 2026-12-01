/** 군중 대화창 상태. `shown`은 지금까지 표시된 글자 수(타자 효과). */
export type DialogState = {
  activeId: string | null;
  speaker: string | null;
  text: string | null;
  shown: number;
};

export type DialogAction =
  | { type: "open"; id: string; speaker: string; text: string }
  | { type: "tick" }
  | { type: "skip" }
  | { type: "close" };

export const initialDialogState: DialogState = {
  activeId: null,
  speaker: null,
  text: null,
  shown: 0,
};

export function dialogReducer(
  state: DialogState,
  action: DialogAction,
): DialogState {
  switch (action.type) {
    case "open":
      return {
        activeId: action.id,
        speaker: action.speaker,
        text: action.text,
        shown: 0,
      };
    case "tick":
      if (state.text === null || state.shown >= state.text.length) return state;
      return { ...state, shown: state.shown + 1 };
    case "skip":
      if (state.text === null || state.shown === state.text.length) return state;
      return { ...state, shown: state.text.length };
    case "close":
      return initialDialogState;
  }
}
