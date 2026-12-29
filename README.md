# 포상금 200만 원 사물 숨바꼭질 CK

2026년 12월 30일 오후 8시에 진행하는 시청자 참여 CK 안내 사이트입니다.
HTML/CSS/JavaScript로 제작되어 설치나 빌드 없이 GitHub Pages에서 운영할 수 있습니다.

**공유 주소: https://ppopo1122.github.io/cso-hide-and-seek-ck/**

이 저장소는 `main` 브랜치의 루트 폴더를 GitHub Pages로 게시하도록 설정되어 있습니다. 아래 새 저장소 안내는 복제해서 사용하는 경우를 위한 설명입니다.

## 먼저 사이트 보기

`index.html`을 더블클릭하면 바로 열립니다. 링크 복사 기능은 웹에 게시한 뒤 사용할 수 있습니다.

Node.js가 설치되어 있다면 이 폴더에서 `npm run dev`를 실행하고 `http://localhost:4173`에 접속해도 됩니다. 추가 패키지 설치는 필요 없습니다.

## GitHub로 공유 링크 만들기 (가장 쉬운 방법)

1. [GitHub](https://github.com)에 로그인합니다.
2. 오른쪽 위 **+ → New repository**를 선택합니다. Repository는 사이트 파일을 보관하는 폴더라는 뜻입니다.
3. 이름을 `cso-hide-and-seek-ck`로 입력하고 **Public**을 선택한 뒤 **Create repository**를 누릅니다.
4. **uploading an existing file**을 눌러 이 폴더의 `index.html`, `style.css`, `script.js`, `event.ics`와 **assets 폴더 전체**를 올리고 **Commit changes**를 누릅니다. 압축 파일은 먼저 풀어야 합니다. `assets/scene.svg`처럼 폴더 구조를 유지해 주세요.
5. 저장소의 **Settings → Pages**로 이동합니다.
6. **Source**를 **Deploy from a branch**, **Branch**를 **main**, 폴더를 **/ (root)**로 선택하고 **Save**를 누릅니다.
7. 배포가 끝나면 같은 화면에 사이트 주소가 표시됩니다. `https://본인아이디.github.io/cso-hide-and-seek-ck/` 형태입니다. 이 링크를 시청자에게 공유하면 됩니다.

이 방법은 `.github` 폴더나 터미널 없이 사용할 수 있습니다. `assets`는 반드시 함께 올려주세요.

## Git으로 배포하는 경우

이 프로젝트에는 `.github/workflows/pages.yml`도 포함되어 있습니다. Git으로 전체 폴더를 올리는 경우 **Settings → Pages → Source → GitHub Actions**를 선택하면 `main` 브랜치 변경 때마다 자동 배포됩니다. 위의 브랜치 배포 방법과 둘 중 하나를 선택하면 됩니다.

## 내용 수정

| 수정할 내용 | 파일 |
| --- | --- |
| 일정, 진행 규칙, 참가자, 점수, 상금, 모집 안내 | `index.html` |
| 색상, 배치, 휴대폰 화면, 인쇄 디자인 | `style.css` |
| 카운트다운 기준 날짜, 체크리스트, 공유 기능 | `script.js` |
| 캘린더 일정 | `event.ics` |
| 메인 포스터 및 공유 이미지 | `assets/poster.png` |

모집 방법은 현재 **추후 공지**로 표시되어 있습니다. 신청 링크가 정해지면 `index.html`의 `recruitment` 영역에 추가하세요. 맵 목록과 동점 처리 기준은 제공된 원문에 없으므로 FAQ에 추가 공지 항목으로 표시했습니다.

행사 날짜를 변경한다면 `index.html`, `script.js`, `event.ics`, 공유 이미지의 날짜를 함께 수정하세요. 체크리스트는 참가 신청 기능이 아니며, 방문자 기기의 브라우저에만 저장됩니다.

## 포함 기능

- 모바일·태블릿·데스크톱 대응
- 스트리머/시청자 점수·상금 탭 및 키보드 조작
- 공유 링크 복사 (실패 시 수동 복사 창)
- 일정 파일 다운로드 (`event.ics`, 한국 오후 8시 = UTC 오전 11시)
- 기기 내 저장되는 준비 체크리스트
- FAQ와 인쇄/PDF 전용 레이아웃 (두 참가자 상금표 모두 출력)
- 카운트다운, 스크롤 위치 메뉴 표시, 키보드 포커스 및 본문 바로가기

Google Fonts를 불러오며, 인터넷 연결이 없어도 시스템 글꼴로 표시됩니다. 외부 이미지나 게임 파일에 의존하지 않습니다. 메인 포스터는 주최자가 제공한 원본을 사용합니다. 스트리머 CK 안내 페이지이며 넥슨 공식 이벤트 페이지가 아닙니다.

공유 미리보기 이미지는 `assets/poster.png`이며 게시 주소를 기준으로 `og:image`, `og:url`을 설정했습니다.

## 포스터 반영 전 백업

GitHub의 `backup/before-poster-20261229` 브랜치에 이전 버전을 보존했습니다. 로컬에는 `backups/before-poster-20261229-190703` 폴더와 같은 이름의 ZIP 파일이 있습니다. 이전 디자인으로 되돌릴 때 이 백업을 사용하면 됩니다.
