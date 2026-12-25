/* ===================================
   Detail Story JS - 프로젝트 상세 모달의 그림 중심 스토리 섹션
   =================================== */

/* 단순화한 정부 민원 포털 '자주 찾는 서비스' (페이지당 8개, target: 정답 — 2페이지에만 있음)
   type: pdf(발급 문서) | link(외부 연결) | form(신청서 작성) */
const storyPortalPages = [
  [
    { label: "토지(임야)대장", type: "pdf" },
    { label: "건축물대장", type: "pdf" },
    { label: "자동차등록원부", type: "pdf" },
    { label: "전입신고", type: "form" },
    { label: "가족관계증명서", type: "link" },
    { label: "여권 재발급", type: "form" },
    { label: "지방세 납세증명", type: "pdf" },
    { label: "납세증명", type: "pdf" },
  ],
  [
    { label: "건강보험 자격득실", type: "pdf" },
    { label: "주민등록등본(초본)", type: "pdf", target: true },
    { label: "사업자등록증명", type: "pdf" },
    { label: "운전경력증명서", type: "pdf" },
    { label: "병적증명서", type: "pdf" },
    { label: "소득금액증명", type: "pdf" },
    { label: "국민연금 가입증명", type: "link" },
    { label: "졸업증명서", type: "link" },
  ],
];

const storyPortalTypeIcons = {
  pdf: "fas fa-file-pdf",
  link: "fas fa-arrow-up-right-from-square",
  form: "fas fa-pen-to-square",
};

/** 스토리 섹션 전체 HTML 생성 (모달 맨 앞에 들어감) */
function renderDetailStory(story) {
  return `
    <div class="detail-story">
      ${story.map((scene, index) => renderStoryScene(scene, index)).join("")}
    </div>
  `;
}

/** 장면 하나 = 번호·질문형 제목·설명 + 그림 */
function renderStoryScene(scene, index) {
  const visual = storyVisuals[scene.visual];
  return `
    <div class="story-scene story-scene--${scene.visual}">
      <div class="story-scene-head">
        <span class="story-step">${String(index + 1).padStart(2, "0")}</span>
        ${scene.kicker ? `<span class="story-kicker">${scene.kicker}</span>` : ""}
      </div>
      <h3 class="story-title">${scene.title}</h3>
      ${scene.text ? `<p class="story-text">${scene.text}</p>` : ""}
      ${visual ? `<div class="story-visual">${visual(scene)}</div>` : ""}
      ${scene.note ? `<p class="story-note">${scene.note}</p>` : ""}
    </div>
  `;
}

/** 브라우저 창 안의 민원 포털 화면 (mode: quiz | wander | guided)
    guided 는 Guider 가 정답을 가리키는 장면이라 2페이지를 보여 줌 */
function renderStoryPortal(mode) {
  const page = mode === "guided" ? 1 : 0;
  const focusable = mode === "quiz" ? "" : 'tabindex="-1"';
  const pages = storyPortalPages
    .map(
      (tiles) => `
        <div class="story-svc-page">
          ${tiles
            .map(
              (tile) => `
            <button type="button" class="story-tile story-tile--${tile.type}${tile.target ? " is-target" : ""}" ${focusable}>
              <span class="story-tile-label">${tile.label}</span><i class="${storyPortalTypeIcons[tile.type]}"></i>
              ${mode === "guided" && tile.target ? '<span class="story-guide-bubble"><img src="images/project/logo/guider.png" alt="">여기를 클릭하세요</span>' : ""}
            </button>`,
            )
            .join("")}
        </div>`,
    )
    .join("");

  return `
    <div class="story-browser story-browser--${mode}" data-page="${page}" ${mode === "quiz" ? `data-start="${Date.now()}"` : ""}>
      <div class="story-browser-bar">
        <span class="story-dots"><i></i><i></i><i></i></span>
        <span class="story-url"><i class="fas fa-lock"></i>www.gov.kr</span>
      </div>
      <div class="story-browser-body">
        <div class="story-portal">
          <div class="story-portal-top">
            <span class="story-portal-logo">정부24</span>
            <span class="story-portal-nav">
              <span>민원서비스</span><span>정책정보</span><span>기관정보</span><span>고객센터</span><span>마이페이지</span>
            </span>
          </div>
          <div class="story-portal-search"><i class="fas fa-magnifying-glass"></i>어떤 민원을 찾으세요?</div>
          <div class="story-portal-banners"><span></span><span></span><span></span></div>
          <div class="story-svc">
            <div class="story-svc-head">
              <span class="story-svc-title">자주 찾는 서비스</span>
              <span class="story-svc-controls">
                <button type="button" class="story-svc-nav" data-dir="-1" aria-label="이전 서비스" ${focusable} ${page === 0 ? "disabled" : ""}><i class="fas fa-chevron-left"></i></button>
                <button type="button" class="story-svc-nav" data-dir="1" aria-label="다음 서비스" ${focusable} ${page === 1 ? "disabled" : ""}><i class="fas fa-chevron-right"></i></button>
                <button type="button" class="story-svc-expand" ${focusable}>펼쳐보기 <i class="fas fa-table-cells-large"></i></button>
              </span>
            </div>
            <div class="story-svc-viewport">
              <div class="story-svc-track" style="transform: translateX(-${page * 100}%)">${pages}</div>
            </div>
          </div>
          ${mode === "wander" ? renderStoryWanderPath() : ""}
        </div>
        ${mode === "guided" ? renderStoryGuiderPanel() : ""}
      </div>
      ${mode === "quiz" ? '<div class="story-quiz-result" aria-live="polite">어디를 눌러야 할지 찾아서 직접 눌러 보세요.</div>' : ""}
    </div>
  `;
}

/** 헤매는 커서 경로 (메뉴 → 검색 → 배너 → … → 이탈) */
function renderStoryWanderPath() {
  return `
    <svg class="story-wander" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M50 92 C 30 70, 20 20, 32 9 S 62 12, 72 9 S 88 30, 60 24 S 20 40, 30 52 S 80 60, 84 72 S 60 96, 96 96" />
    </svg>
    <span class="story-wander-mark" style="left:32%;top:9%">?</span>
    <span class="story-wander-mark" style="left:72%;top:9%">?</span>
    <span class="story-wander-mark" style="left:30%;top:50%">?</span>
    <span class="story-wander-mark" style="left:84%;top:72%">?</span>
    <span class="story-wander-exit"><i class="fas fa-door-open"></i>이탈</span>
  `;
}

/** Guider 사이드패널 (질문 → 안내) */
function renderStoryGuiderPanel() {
  return `
    <div class="story-guider-panel">
      <div class="story-guider-head"><img src="images/project/logo/guider.png" alt="">Guider</div>
      <div class="story-chat story-chat--user">주민등록등본 떼고 싶어요</div>
      <div class="story-chat story-chat--bot">화면에 표시한 <b>주민등록등본(초본)</b>을 눌러 주세요.</div>
    </div>
  `;
}

/* 장면별 그림 */
const storyVisuals = {
  /* 개요: 질문 → 화면 읽기 → 가리키기 + 프로젝트 기본 정보 */
  overview: (scene) => `
    <div class="story-loop">
      <div class="story-loop-step">
        <span class="story-loop-icon"><i class="fas fa-comment-dots"></i></span>
        <strong>묻는다</strong><span>"등본 떼고 싶어요"</span>
      </div>
      <i class="fas fa-arrow-right story-loop-arrow"></i>
      <div class="story-loop-step">
        <span class="story-loop-icon"><i class="fas fa-code"></i></span>
        <strong>화면을 읽는다</strong><span>지금 페이지의 DOM 분석</span>
      </div>
      <i class="fas fa-arrow-right story-loop-arrow"></i>
      <div class="story-loop-step is-accent">
        <span class="story-loop-icon"><i class="fas fa-crosshairs"></i></span>
        <strong>가리킨다</strong><span>누를 곳을 화면 위에 표시</span>
      </div>
    </div>
    <div class="story-facts">
      ${scene.facts.map((f) => `<div class="story-fact"><span>${f.label}</span><strong>${f.value}</strong></div>`).join("")}
    </div>
  `,

  /* 질문: 직접 찾아보는 퀴즈 화면 */
  quiz: () => renderStoryPortal("quiz"),

  /* 헤맴: 커서 경로 + 통계 */
  wander: (scene) => `
    <div class="story-split">
      ${renderStoryPortal("wander")}
      <div class="story-stat">
        <strong>${scene.stat.value}</strong>
        <span>${scene.stat.label}</span>
      </div>
    </div>
  `,

  /* 통찰: 몰랐던 것은 '무엇'이 아니라 '어디' */
  insight: () => `
    <div class="story-insight">
      <div class="story-insight-card is-wrong">
        <i class="fas fa-xmark"></i>
        <strong>무엇을 해야 하는지</strong>
        <span>"등본을 떼야 한다"는 이미 알고 있다</span>
      </div>
      <div class="story-insight-card is-right">
        <i class="fas fa-location-crosshairs"></i>
        <strong>어디를 눌러야 하는지</strong>
        <span>지금 이 화면에서 그 버튼이 어디 있는지 모른다</span>
      </div>
    </div>
  `,

  /* 기존 방식 3가지의 한계 */
  compare: (scene) => `
    <div class="story-compare">
      ${scene.options
        .map(
          (opt) => `
        <div class="story-option">
          <div class="story-option-art">${opt.art}</div>
          <strong class="story-option-name">${opt.name}</strong>
          <span class="story-option-limit"><i class="fas fa-triangle-exclamation"></i>${opt.limit}</span>
        </div>`,
        )
        .join("")}
    </div>
  `,

  /* 해법: 같은 화면 + Guider 안내 */
  guided: (scene) => `
    ${renderStoryPortal("guided")}
    <div class="story-principles">
      ${scene.principles.map((p) => `<div class="story-principle"><i class="${p.icon}"></i><strong>${p.title}</strong><span>${p.text}</span></div>`).join("")}
    </div>
  `,

  /* 작동 원리: 요소 압축 → 매칭 → 표시 (+ 재질문) */
  pipeline: (scene) => `
    <div class="story-pipeline">
      ${scene.steps
        .map(
          (s, i) => `
        ${i > 0 ? '<i class="fas fa-chevron-right story-pipeline-arrow"></i>' : ""}
        <div class="story-pipe">
          <span class="story-pipe-value">${s.value}</span>
          <span class="story-pipe-label">${s.label}</span>
          ${s.bar !== undefined ? `<span class="story-pipe-bar"><i style="width:${s.bar}%"></i></span>` : ""}
        </div>`,
        )
        .join("")}
    </div>
    <div class="story-retry"><i class="fas fa-rotate-left"></i>${scene.retry}</div>
  `,

  /* 결과: 시간 비교 막대 + 핵심 수치 */
  result: (scene) => `
    <div class="story-result">
      <div class="story-time">
        <span class="story-time-title">과업 수행 시간</span>
        <div class="story-time-row"><span>사용 전</span><span class="story-time-bar"><i style="width:100%"></i></span></div>
        <div class="story-time-row is-after"><span>Guider</span><span class="story-time-bar"><i style="width:21%"></i></span><b>79%↓</b></div>
      </div>
      <div class="story-numbers">
        ${scene.numbers.map((n) => `<div class="story-number"><strong>${n.value}</strong><span>${n.label}</span></div>`).join("")}
      </div>
    </div>
  `,
};

/** 퀴즈 화면에 처음 마우스가 올라온 순간부터 시간을 잼 (터치 기기는 렌더 시점 기준) */
function handleDetailStoryHover(e) {
  const browser = e.target.closest(".story-browser--quiz");
  if (!browser || browser.dataset.armed) return;
  browser.dataset.armed = "true";
  browser.dataset.start = String(Date.now());
}

/** 스토리 안의 클릭 처리 (퀴즈 타일) — modal.js 의 sectionsEl.onclick 에서 호출 */
function handleDetailStoryClick(e) {
  const nav = e.target.closest(".story-browser--quiz .story-svc-nav, .story-browser--quiz .story-svc-expand");
  if (nav) {
    moveStoryServicePage(nav);
    return true;
  }

  const tile = e.target.closest(".story-browser--quiz .story-tile");
  if (!tile) return false;

  const browser = tile.closest(".story-browser");
  const result = browser.querySelector(".story-quiz-result");

  if (tile.classList.contains("is-target")) {
    const seconds = Math.max(1, Math.round((Date.now() - Number(browser.dataset.start)) / 1000));
    tile.classList.add("is-found");
    browser.classList.add("is-solved");
    result.innerHTML = `<i class="fas fa-check"></i> 찾으셨네요! <b>${seconds}초</b> 걸렸습니다. 처음 보는 사이트라면, 그리고 부모님이라면 어땠을까요?`;
  } else {
    tile.classList.remove("is-wrong");
    void tile.offsetWidth; // 흔들림 애니메이션 재시작
    tile.classList.add("is-wrong");
    const label = tile.querySelector(".story-tile-label").textContent;
    result.innerHTML = `<i class="fas fa-xmark"></i> 여기는 <b>${label}</b>이에요. 다시 찾아보세요.`;
  }
  return true;
}

/** '자주 찾는 서비스' 좌우 넘기기 · 펼쳐보기 */
function moveStoryServicePage(button) {
  const browser = button.closest(".story-browser");
  const svc = browser.querySelector(".story-svc");

  if (button.classList.contains("story-svc-expand")) {
    const expanded = svc.classList.toggle("is-expanded");
    button.innerHTML = expanded ? '접기 <i class="fas fa-chevron-up"></i>' : '펼쳐보기 <i class="fas fa-table-cells-large"></i>';
    return;
  }

  const lastPage = storyPortalPages.length - 1;
  const page = Math.min(lastPage, Math.max(0, Number(browser.dataset.page) + Number(button.dataset.dir)));
  browser.dataset.page = String(page);
  svc.querySelector(".story-svc-track").style.transform = `translateX(-${page * 100}%)`;
  svc.querySelectorAll(".story-svc-nav").forEach((nav) => {
    nav.disabled = nav.dataset.dir === "-1" ? page === 0 : page === lastPage;
  });
}
