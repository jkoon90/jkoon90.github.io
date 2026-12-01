# worklog

Claude Code 작업 세션이 끝날 때마다 내용을 요약해 개인 작업 로그로 남기는 hook.
이 블로그의 글은 이 로그에서 나온다 (`.claude/skills/blog-writing`).

```
Claude Code 세션 종료
  → session-end.mjs (SessionEnd hook)
      개인 레포인지 확인 (git remote owner)
      대화 텍스트만 추출 (도구 입출력 제외)
      백그라운드에서 claude -p 로 요약
  → ~/.worklog/2026-12-01.md 에 항목 추가
  → blog-writing 스킬이 로그를 읽어 글 초안 작성
  → 글 하단에 "작업 로그 N건을 바탕으로 정리" 표시
```

## 설치

```bash
node tools/worklog/install.mjs          # ~/.claude/settings.json 에 hook 추가 (.bak 백업)
node tools/worklog/install.mjs --remove # 제거
```

## 설정 (환경 변수)

| 변수 | 기본값 | 설명 |
| --- | --- | --- |
| `WORKLOG_DIR` | `~/.worklog` | 로그 폴더. 공개 레포 밖에 둔다 |
| `WORKLOG_OWNERS` | `jkoon90` | 기록할 GitHub owner (쉼표 구분). 그 외 레포는 아무것도 읽지 않는다 |
| `WORKLOG_MODEL` | `sonnet` | 요약에 쓸 모델 |
| `WORKLOG_MIN_TURNS` | `3` | 사용자 메시지가 이보다 적은 세션은 건너뜀 |
| `WORKLOG_TIMEOUT_MS` | `180000` | 요약 제한 시간. 넘으면 하위 프로세스까지 종료 |
| `WORKLOG_DISABLE` | | `1`이면 기록하지 않음 |

## 로그 형식

```md
# 2026-12-01

## 14:58 · jkoon90/jkoon90.github.io
<!-- session: … -->

- **한 일:** …
- **이유:** …
- **배운 점:** …
- **글감:** …
```

## 동작 원칙

- **세션 종료를 막지 않는다.** hook은 판단만 하고(수십 ms) 요약은 분리된 백그라운드 프로세스가 한다.
- **멈추지 않는다.**
  - hook: stdin이 3초 안에 닫히지 않으면 포기한다. settings에도 `timeout: 10`을 건다.
  - 요약: `WORKLOG_TIMEOUT_MS` 안에 끝나지 않으면 `claude`와 그 하위 프로세스를 프로세스 그룹째 종료한다.
  - 그래도 남으면 제한 시간 + 10초에 worker가 스스로 종료한다.
  - `claude`를 못 찾는 등 실행 오류는 `.hook.log`에만 남긴다.
- **PATH에 기대지 않는다.** 설치할 때 `node`와 `claude`의 절대 경로를 hook 명령에 박아 둔다 (데스크톱 앱·nvm 환경 대비). 다시 설치하면 경로가 갱신된다.
- **재귀 방지.** 요약용 `claude -p`는 `WORKLOG_CHILD=1`, 임시 폴더, `--setting-sources local`, `--no-session-persistence`로 실행되어 다시 hook을 부르지 않는다.
- **남길 게 없으면 남기지 않는다.** 짧은 세션은 건너뛰고, 요약 모델이 `SKIP`을 내면 기록하지 않는다.
- **실패는 조용히.** 오류는 `~/.worklog/.hook.log`에만 남긴다.
