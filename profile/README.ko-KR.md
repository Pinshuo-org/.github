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

<p>병음과 음성이 하나의 세션을 공유하고, 그 뒤의 엔진을 교체할 수 있는 입력기입니다.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>제품 개요</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">문서</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">소스 코드</a>
</p>

</div>

---

## 한눈에 보기

- **하나의 세션.** 병음과 음성을 같은 입력 세션 안에서 마칠 수 있어, 두 입력 방식 사이를 오갈 필요가 없습니다.
- **교체 가능한 백엔드.** 프런트엔드는 Gateway에만 연결합니다. 백엔드를 추가하려면 컨테이너를 하나 추가하고 Gateway 설정에 등록하면 됩니다.
- **네이티브 프런트엔드.** 프런트엔드는 사용자의 컴퓨터에서 실행되며, 가능한 한 네이티브 방식으로 구현합니다.
- **구현보다 먼저 계약.** 프런트엔드, 백엔드, 외부로 내보내는 데이터에는 각각 언어에 독립적인 계약이 있습니다.

## 전체 구조

네이티브 프런트엔드 → Gateway 컨테이너 → 여러 백엔드 컨테이너(병음, 음성). Gateway가 결과를 모으고 선별하고 정렬해 프런트엔드에 돌려줍니다. 프런트엔드를 제외한 모든 구성 요소는 컨테이너로 배포합니다.

## 저장소

| 저장소 | 내용 |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | 제품 본체: 프로토콜 계약, Gateway, 백엔드, 프런트엔드. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | 문서 사이트. 게시 주소: [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## 라이선스

Pinshuo 저장소는 Apache-2.0으로 공개되어 있습니다. 각 저장소의 `LICENSE`를 참고하세요.
