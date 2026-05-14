# NEXUS COMMAND: Global Strategy Simulator

**NEXUS COMMAND**는 현대 지정학적 시뮬레이터에서 영감을 받은 대규모 브라우저 기반 그랜드 전략 전쟁 시뮬레이션 게임입니다. 플레이어는 근미래의 국가를 통치하며 전쟁, 경제, 외교, 병참, 그리고 역동적인 세계 사건들을 관리해야 합니다.

## 🌌 주요 특징 (Version 1.0)
- **실시간 지도 렌더링**: Canvas API를 활용한 부드러운 전역 지도 인터페이스.
- **모듈형 시스템**: 경제, 전쟁, 외교, AI, 병참, 정치 시스템이 독립적으로 작동하여 확장성이 뛰어납니다.
- **자율적 AI 국가**: 각 국가는 자체적인 예산 관리, 군사 확장, 외교적 결정을 내립니다.
- **현대적 UI/UX**: 다크 모드 기반의 군사적이고 데이터 중심적인 인터페이스.
- **역동적인 세계 뉴스**: AI 행동과 국가 상태에 따라 실시간으로 생성되는 뉴스 피드.

## 🛠 기술 스택
- **Engine**: Vanilla JavaScript (ES6+)
- **Graphics**: HTML5 Canvas API
- **Styling**: Modern CSS3 (Variables, Flexbox, Backdrop-filter)
- **Data**: JSON-based configuration

## 📂 프로젝트 구조
```text
/assets      - 이미지, 사운드, 지도 데이터
/data        - 국가, 자원, 기술 데이터 (JSON)
/systems     - 핵심 게임 로직 (Economy, Warfare, AI 등)
/ui          - HUD 및 정보 패널 관리
/styles      - 테마 및 레이아웃 CSS
index.html   - 메인 진입점
main.js      - 게임 루프 및 시스템 초기화
```

## 🚀 시작하기
이 프로젝트는 별도의 서버 설정 없이 브라우저에서 바로 실행 가능합니다. (단, `fetch` API 사용을 위해 로컬 서버 환경 권장)

1. 저장소를 클론합니다.
2. `index.html`을 브라우저에서 엽니다.
3. 국가를 선택하고 세계 패권을 향한 전략을 수립하세요.

## 🗺 개발 로드맵
- [ ] **Phase 1**: 핵심 시뮬레이션 엔진 및 기초 UI (완료)
- [ ] **Phase 2**: 상세 지도 데이터 및 영토 점령 시스템
- [ ] **Phase 3**: 기술 트리 및 사이버 전쟁 시스템 추가
- [ ] **Phase 4**: 멀티플레이어 지원 및 세이브 시스템 고도화

## 📜 라이선스
MIT License - 자유롭게 수정 및 배포가 가능합니다.
