<div align="center">

<img src="./assets/logo.svg" alt="Pinshuo" width="96" />

# Pinshuo(拼说)

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-Hant.md">繁體中文</a> ·
  <a href="./README.ja-JP.md">日本語</a> ·
  <a href="./README.ko-KR.md">한국어</a> ·
  <a href="./README.de-DE.md">Deutsch</a> ·
  <a href="./README.fr-FR.md">Français</a> ·
  <a href="./README.es-ES.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (Brasil)</a> ·
  <a href="./README.ru-RU.md">Русский</a>
</p>

<p><strong>병음과 음성을 하나의 세션으로. 뒤의 엔진은 교체할 수 있습니다.</strong></p>

<p>병음과 음성이 하나의 입력 세션을 공유합니다. Pinshuo는 선택한 여러 엔진에 동시에 물어보고 가장 가능성 높은 결과를 맨 앞에 둡니다. 엔진은 바꿀 수도, 직접 추가할 수도 있습니다.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>다운로드와 설치</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">제품 개요</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">문서</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">소스 코드</a>
</p>

<p>음성 입력은 현재 Linux에서만 됩니다. Windows는 병음만 지원하고, macOS는 계획 중입니다.</p>

</div>

---

![Pinshuo 단면도: 키 입력과 음성이 하나의 세션으로 들어와 사용 중인 앱에 입력된다.](./assets/org-session.en.avif)

## 한눈에 보기

- **하나의 세션.** 병음과 음성을 같은 입력 세션 안에서 마칠 수 있어, 두 입력 방식 사이를 오갈 필요가 없습니다.
- **교체 가능한 백엔드.** 프런트엔드는 Gateway에만 연결합니다. 백엔드를 추가하려면 컨테이너를 하나 추가하고 Gateway 설정에 등록하면 됩니다.
- **네이티브 프런트엔드.** 프런트엔드는 사용자의 컴퓨터에서 실행되며, 가능한 한 네이티브 방식으로 구현합니다.
- **구현보다 먼저 계약.** 프런트엔드, 백엔드, 외부로 내보내는 데이터에는 각각 언어에 독립적인 계약이 있습니다.

## 전체 구조

네이티브 프런트엔드 → Gateway 컨테이너 → 여러 백엔드 컨테이너(병음, 음성). Gateway가 결과를 모으고 선별하고 정렬해 프런트엔드에 돌려줍니다. 프런트엔드를 제외한 모든 구성 요소는 컨테이너로 배포합니다.

![Pinshuo 구조: 네이티브 프런트엔드, Gateway, 교체 가능한 병음·음성 백엔드 컨테이너.](./assets/org-architecture.en.avif)

![여러 엔진을 동시에 사용: 병음은 하나의 후보 목록으로 합쳐지고, 음성은 일치하면 병합하고 다르면 선택 카드를 보여 준다.](./assets/org-multi.en.avif)

## 자주 묻는 질문

**입력기를 왜 컨테이너로 만드나요?**

Gateway와 각 백엔드 엔진은 컨테이너로 실행되고, 프런트엔드는 시스템의 입력기 프레임워크에 붙어야 하므로 네이티브로 남습니다. 덕분에 프런트엔드를 건드리지 않고 엔진을 바꿀 수 있고, 엔진 하나가 고장 나도 입력이 멈추지 않으며(상태 점검, 시간 초과 시 대체, 재연결), 백엔드를 이 컴퓨터, LAN, 원격 어디에나 둘 수 있습니다. 대가는 rootless podman 설치, 추가 메모리, 키마다 몇 밀리초 증가입니다([한 대의 컴퓨터에서 한 번만 측정](https://pinshuo.hagicode.com/en-US/compare/measurements/): 엔진 구간 약 3.4~4.5 ms).

**Pinshuo mini와 전체 버전 Pinshuo는 무엇이 다른가요?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini)는 간소화한 버전입니다. 병음만 지원하고, 병음 백엔드는 한 번에 하나(기본은 Wanxiang), 후보는 각 프레임워크 기본 후보 창에 표시되며, UI 도우미 프로세스가 없고, 아직 체험 버전입니다. 전체 버전 Pinshuo는 병음과 음성을 하나의 세션에서 처리하고, 각각 여러 엔진을 동시에 써서 최선의 결과를 고르며, 후보 카드와 음성 패널을 그리는 UI 도우미가 있습니다. mini의 프로토콜은 전체 버전의 부분집합이며 둘은 함께 설치할 수 있습니다.

**어느 쪽을 설치해야 하나요?**

음성 입력이나 여러 엔진 동시 사용이 필요하면 전체 버전(음성은 현재 Linux만). 병음만 필요하거나 "프런트엔드와 엔진의 분리"를 체험하고 싶다면 Pinshuo mini. 쓸 만한 Wanxiang 병음 하나면 충분하다면 Wanxiang을 직접 설치하는 편이 더 간단하고 성숙합니다.

더 많은 답변: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini와 Wanxiang 직접 설치 비교](https://pinshuo.hagicode.com/en-US/compare/)(문서 사이트는 현재 중국어 간체와 영어만 있습니다).

## 저장소

| 저장소 | 내용 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 제품 본체: 프로토콜 계약, Gateway, 백엔드, 프런트엔드. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | 축소판: 병음만, Wanxiang 백엔드 하나, 음성과 UI 도우미 없음. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Rime 후보 창 테마. Weasel(Windows), Squirrel(macOS), fcitx5-rime(Linux)용이며 색상은 Pinshuo와 같습니다. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | CI 플랫폼에 의존하지 않는 채널별 패키징·릴리스 스크립트. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 문서 사이트. 게시 주소: [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## 지원과 라이선스

질문과 버그: [Issues](https://github.com/Pinshuo-org/pinshuo/issues). 릴리스별 패키지와 체크섬: [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Pinshuo 저장소는 Apache-2.0으로 공개되어 있습니다. 각 저장소의 `LICENSE`를 참고하세요.
