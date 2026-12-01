"use client";

import {
  type KeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import crowd from "../../scripts/crowd/characters.json";
import { CrowdDialog } from "@/components/crowd-dialog";
import { crowdLines, hint, welcome } from "@/content/crowd";
import {
  dialogReducer,
  initialDialogState,
} from "@/lib/dialog-state";
import { createShuffleBag } from "@/lib/shuffle-bag";

const IMAGE_SRC = "/images/profile-illustration.webp";
const WIDTH = 768;
const HEIGHT = 1376;
const PROTAGONIST_ID = "protagonist";
const CLIP_ID = "crowd-protagonist-clip";
const TYPING_MS = 30;

type Hit = { cx: number; cy: number; rx: number; ry: number };

const characters = crowd.characters.map(({ id, name, bbox, hit }) => ({
  id,
  name,
  bbox: bbox as [number, number, number, number],
  hit: hit as Hit,
}));
const protagonist = {
  bbox: crowd.protagonist.bbox as [number, number, number, number],
  hit: crowd.protagonist.hit as Hit,
};

const fade =
  "pointer-events-none transition-opacity duration-150 motion-reduce:transition-none";
// 전역 :focus-visible outline은 SVG에서 사각 박스로 그려져(브라우저마다 다름) 끄고,
// 대신 타원 테두리로 포커스를 보여 준다.
const hitArea =
  "cursor-pointer fill-transparent stroke-accent stroke-0 outline-none! focus-visible:stroke-2";

/**
 * 일러스트 위에 겹치는 인터랙션 레이어.
 * hover하면 군중 인물이 채색되고, 누르면 아래쪽 대화창에서 한마디씩 한다.
 */
export function CrowdOverlay() {
  const [state, dispatch] = useReducer(dialogReducer, initialDialogState);
  const [hovered, setHovered] = useState<string | null>(null);
  const [hasOpened, setHasOpened] = useState(false);
  const bag = useRef<{ next(): string } | null>(null);
  const lastHit = useRef<SVGElement | null>(null);

  const typing = state.text !== null && state.shown < state.text.length;

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => dispatch({ type: "tick" }), TYPING_MS);
    return () => clearTimeout(timer);
  }, [typing, state.shown]);

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") dispatch({ type: "close" });
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const open = useCallback(
    (id: string, speaker: string, text: string) => {
      dispatch({ type: "open", id, speaker, text });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        dispatch({ type: "skip" });
      }
      setHasOpened(true);
    },
    [],
  );

  function activate(id: string, name: string) {
    // 같은 인물을 타자 중에 다시 누르면 새 문구 대신 지금 문장을 끝까지 보여 준다.
    if (id === state.activeId && typing) {
      dispatch({ type: "skip" });
      return;
    }
    if (id === PROTAGONIST_ID) {
      open(id, welcome.name, welcome.text);
      return;
    }
    bag.current ??= createShuffleBag(crowdLines);
    open(id, name, bag.current.next());
  }

  function hitProps(id: string, name: string) {
    return {
      role: "button",
      tabIndex: 0,
      "aria-label": name,
      className: hitArea,
      onPointerEnter: () => setHovered(id),
      onPointerLeave: () => setHovered((current) => (current === id ? null : current)),
      onFocus: () => setHovered(id),
      onBlur: () => setHovered((current) => (current === id ? null : current)),
      onClick: (event: MouseEvent<SVGElement>) => {
        lastHit.current = event.currentTarget;
        activate(id, name);
      },
      onKeyDown: (event: KeyboardEvent<SVGElement>) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          lastHit.current = event.currentTarget;
          activate(id, name);
        }
      },
    };
  }

  const lit = (id: string) => hovered === id || state.activeId === id;

  return (
    <>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <clipPath id={CLIP_ID}>
            <rect
              x={protagonist.bbox[0]}
              y={protagonist.bbox[1]}
              width={protagonist.bbox[2]}
              height={protagonist.bbox[3]}
            />
          </clipPath>
        </defs>

        <rect
          width={WIDTH}
          height={HEIGHT}
          className="fill-transparent"
          onClick={() => dispatch({ type: "close" })}
        />

        <image
          href={IMAGE_SRC}
          width={WIDTH}
          height={HEIGHT}
          clipPath={`url(#${CLIP_ID})`}
          className={`brightness-110 ${fade} ${lit(PROTAGONIST_ID) ? "opacity-100" : "opacity-0"}`}
        />
        {characters.map(({ id, bbox }) => (
          <image
            key={id}
            href={`/images/crowd/${id}.webp`}
            x={bbox[0]}
            y={bbox[1]}
            width={bbox[2]}
            height={bbox[3]}
            className={`mix-blend-multiply ${fade} ${lit(id) ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        <ellipse
          {...hitProps(PROTAGONIST_ID, welcome.name)}
          cx={protagonist.hit.cx}
          cy={protagonist.hit.cy}
          rx={protagonist.hit.rx}
          ry={protagonist.hit.ry}
        />
        {characters.map(({ id, name, hit }) => (
          <ellipse
            key={id}
            {...hitProps(id, name)}
            cx={hit.cx}
            cy={hit.cy}
            rx={hit.rx}
            ry={hit.ry}
          />
        ))}
      </svg>

      <div aria-live="polite" className="absolute inset-x-6 bottom-6">
        {state.text !== null && state.speaker !== null ? (
          <CrowdDialog
            speaker={state.speaker}
            text={state.text}
            shown={state.shown}
            onAdvance={() => {
              if (typing) dispatch({ type: "skip" });
            }}
            onClose={() => {
              dispatch({ type: "close" });
              lastHit.current?.focus();
            }}
          />
        ) : (
          !hasOpened && (
            <p className="inline-block bg-background-1 px-2 py-1 text-label-13 text-gray-900">
              {hint}
            </p>
          )
        )}
      </div>
    </>
  );
}
