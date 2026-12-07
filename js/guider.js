/* ===================================
   Guider JS - Guider 데모 (채팅 → 클릭 위치 안내)
   =================================== */

/*
 * 실제 Guider 는 DOM 요약 + Claude API 로 의도를 매칭하지만,
 * GitHub Pages(정적 호스팅)에는 서버가 없어 API 키를 숨길 수 없다.
 * 그래서 이 데모는 "키워드 규칙"으로 의도를 매칭하고,
 * 화살표·하이라이트 안내만 실제 Guider 와 같은 방식으로 보여준다.
 */

const GUIDER_DEFAULT_PROJECT_ID = 13;

/* 재질문 선택지 정렬: 메인 '주요 프로젝트'(Guider → IEUM → RE:FACTORY)를 먼저, 나머지는 projectsData 순서 */
const GUIDER_PRIORITY_PROJECT_IDS = [13, 1, 14];

/* 질문에 프로젝트 이름이 있으면 해당 프로젝트로 안내 (없으면 재질문 또는 Guider) */
const guiderProjectKeywords = [
  { id: 13, words: ["guider", "가이더"] },
  { id: 1, words: ["ieum", "이음"] },
  { id: 14, words: ["refactory", "re:factory", "리팩토리", "리팩터리"] },
  { id: 2, words: ["n.o.d.e", "노드"] },
  { id: 3, words: ["무색무광"] },
];

/* 첫 화면 예시 질문 카드 */
const guiderSuggestionsData = ["논문을 확인하고 싶어", "이력서 받으려면 어떻게 해?"];

/**
 * 의도 목록 — words 중 하나라도 포함되면 매칭 (점수가 가장 높은 의도 선택)
 * targets: 후보 요소들. 현재 화면에 보이는 후보를 우선 안내하고, 없으면 첫 후보로 이동
 */
const guiderIntentsData = [
  {
    key: "phone",
    label: "전화번호",
    words: ["전화번호", "전화", "연락처", "핸드폰", "휴대폰", "번호", "phone"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderInfoValue("연락처"), place: "상단 메뉴 [About] → 기본 정보의 '연락처'" },
    reply: () => "전화번호는 About 섹션의 기본 정보에 있어요.",
  },
  {
    key: "email",
    label: "이메일",
    words: ["이메일", "메일", "email", "mail", "gmail"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderInfoValue("이메일"), place: "상단 메뉴 [About] → 기본 정보의 '이메일'" },
    reply: () => "이메일 주소는 About 섹션의 기본 정보에 있어요.",
  },
  {
    key: "birth",
    label: "생년월일",
    words: ["생년월일", "생일", "나이", "몇살", "출생", "birthday"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderInfoValue("생년월일"), place: "상단 메뉴 [About] → 기본 정보의 '생년월일'" },
    reply: () => "생년월일은 About 섹션의 기본 정보에 있어요.",
  },
  {
    key: "military",
    label: "병역",
    words: ["병역", "군대", "군필", "전역", "military"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderInfoValue("병역"), place: "상단 메뉴 [About] → 기본 정보의 '병역'" },
    reply: () => "병역 사항은 About 섹션의 기본 정보에 있어요.",
  },
  {
    key: "mbti",
    label: "MBTI",
    words: ["mbti", "엠비티아이", "성격"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderInfoValue("MBTI"), place: "상단 메뉴 [About] → 기본 정보의 'MBTI'" },
    reply: () => "MBTI는 About 섹션의 기본 정보에 있어요.",
  },
  {
    key: "paper",
    label: "논문 보기",
    askProject: { noun: "논문", has: (p) => (p.achievements || {}).paper > 0, count: (p) => `논문 ${p.achievements.paper}편` },
    words: ["논문", "페이퍼", "paper", "학회", "저널", "연구"],
    targets: (pid) => [
      { selector: `.hero-project-result[data-project-id="${pid}"][data-action="paper"]`, place: "메인 화면 '주요 프로젝트'의 [논문] 버튼" },
      { selector: `.project-card[data-id="${pid}"] .btn-paper`, place: "Projects 카드의 [논문보기] 버튼", projectId: pid },
    ],
    reply: (name) => `${name}의 논문은 여기서 볼 수 있어요. 표시된 버튼을 누르면 PDF 뷰어가 열려요.`,
  },
  {
    key: "award",
    label: "수상 내역",
    askProject: { noun: "수상 내역", has: (p) => (p.achievements || {}).award > 0, count: (p) => `수상 ${p.achievements.award}회` },
    words: ["수상", "상장", "어워드", "award", "대회", "입상", "대상"],
    targets: (pid) => [
      { selector: `.hero-project-result[data-project-id="${pid}"][data-action="award"]`, place: "메인 화면 '주요 프로젝트'의 [수상] 버튼" },
      { selector: `.project-card[data-id="${pid}"] .btn-award`, place: "Projects 카드의 [상장보기] 버튼", projectId: pid },
    ],
    reply: (name) => `${name}의 상장은 이 버튼을 누르면 모아서 볼 수 있어요.`,
  },
  {
    key: "certificate",
    label: "수료증",
    words: ["수료증", "수료", "이수증", "certificate", "교육과정"],
    askProject: {
      noun: "수료증",
      has: (p) => p.hasCertificate && getGuiderAssetCount(p, "certificate") > 0,
      count: (p) => `수료증 ${getGuiderAssetCount(p, "certificate")}장`,
    },
    targets: (pid) => [
      { selector: `.project-card[data-id="${pid}"] .btn-certificate`, place: "Projects 카드의 [수료증보기] 버튼", projectId: pid },
    ],
    reply: (name) => `${name}의 수료증은 이 버튼을 누르면 볼 수 있어요.`,
  },
  {
    key: "patent",
    label: "특허",
    words: ["특허", "patent", "출원"],
    targets: () => [
      { selector: `.hero-project-result[data-project-id="13"][data-action="patent"]`, place: "메인 화면 '주요 프로젝트'의 [특허] 버튼" },
      { selector: `.project-card[data-id="13"] .btn-patent`, place: "Projects 카드의 [특허보기] 버튼", projectId: 13 },
    ],
    reply: () => "특허는 Guider 프로젝트에 있어요. 이 버튼을 눌러 보세요.",
  },
  {
    key: "demo",
    label: "시연 영상",
    askProject: {
      noun: "시연 영상",
      has: (p) => Boolean(p.detailData && p.detailData.demoVideos),
      count: (p) => `영상 ${p.detailData.demoVideos.length}개`,
    },
    words: ["시연", "영상", "데모", "demo", "video", "동영상"],
    targets: (pid) => [
      { selector: `.hero-project-main[data-id="${pid}"]`, place: "메인 화면 '주요 프로젝트'의 카드" },
      { selector: `.project-card[data-id="${pid}"] .project-image-wrapper`, place: "Projects 섹션의 프로젝트 카드", projectId: pid },
    ],
    reply: (name) => `${name} 카드를 누르면 상세 모달이 열리고, 아래쪽에서 시연 영상을 볼 수 있어요.`,
  },
  {
    key: "resume",
    label: "이력서",
    words: ["이력서", "resume", "cv", "레쥬메", "경력기술서"],
    targets: () => [{ selector: ".btn-resume-download", place: "메인 화면의 [이력서 다운로드] 버튼" }],
    reply: () => "이력서는 이 버튼으로 바로 PDF를 내려받을 수 있어요.",
  },
  {
    key: "contact",
    label: "연락하기",
    words: ["연락", "문의", "컨택", "contact", "채용", "제안"],
    targets: () => [
      { selector: '.nav-link[href="#contact"]', place: "상단 메뉴의 [Contact]" },
      { selector: ".contact-form-wrapper", place: "Contact 섹션의 메일 폼", pointer: "여기서 메일을 보낼 수 있어요" },
    ],
    reply: () => "Contact 섹션에서 연락처를 확인하거나, 폼으로 바로 메일을 보낼 수 있어요.",
  },
  {
    key: "github",
    label: "GitHub",
    words: ["github", "깃허브", "깃헙", "레포", "소스코드"],
    targets: () => [{ selector: '.archiving-section a[href*="github.com/hoho715-park"]', place: "Archiving 섹션의 GitHub 카드" }],
    reply: () => "GitHub 저장소는 이 카드를 누르면 새 탭에서 열려요.",
  },
  {
    key: "blog",
    label: "개발 블로그",
    words: ["블로그", "blog", "devlog", "포스팅"],
    targets: () => [{ selector: '.archiving-section a[href*="hoho_devlog"]', place: "Archiving 섹션의 블로그 카드" }],
    reply: () => "개발 블로그는 이 카드를 누르면 열려요.",
  },
  {
    key: "gpaMajor",
    label: "전공 학점",
    words: ["전공학점", "전공평균", "전공성적", "전공평점", "전공gpa"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderGpaValue("전공 평균"), place: "상단 메뉴 [About] → 학점 변화의 '전공 평균'" },
    reply: (els) => `전공 평균 학점은 <b>${getGuiderText(els)}</b>예요. 학기별 변화는 옆 그래프에서 볼 수 있어요.`,
  },
  {
    key: "gpa",
    label: "학점",
    words: ["학점", "gpa", "성적", "평점"],
    info: { nav: '.nav-link[href="#about"]', find: () => findGuiderGpaValue("총 평균"), place: "상단 메뉴 [About] → 학점 변화의 '총 평균'" },
    reply: (els) => `총 평균 학점은 <b>${getGuiderText(els)}</b>예요. 학기별 변화는 옆 그래프에서 볼 수 있어요.`,
  },
  {
    key: "education",
    label: "학력",
    words: ["학력", "학교", "대학", "전공", "education"],
    info: {
      nav: '.nav-link[href="#about"]',
      find: () => [...document.querySelectorAll(".education-item:first-child .school-name, .education-item:first-child .school-major")],
      place: "상단 메뉴 [About] → Education",
    },
    reply: () => "홍익대학교 소프트웨어융합학과에 재학 중이에요. 위치를 안내해 드릴게요.",
  },
  {
    key: "skills",
    label: "기술 스택",
    words: ["기술", "스택", "스킬", "skill", "stack", "언어", "프레임워크"],
    targets: () => [
      { selector: '.nav-link[href="#skills"]', place: "상단 메뉴의 [Skills]" },
      { selector: ".skills-filter", place: "Skills 섹션의 분야 필터" },
    ],
    reply: () => "기술 스택은 Skills 섹션에서 분야별로 필터링해서 볼 수 있어요.",
  },
  {
    key: "projects",
    label: "프로젝트",
    words: ["프로젝트", "project", "포트폴리오", "작업물"],
    targets: () => [
      { selector: '.nav-link[href="#projects"]', place: "상단 메뉴의 [Projects]" },
      { selector: ".projects-section .section-header", place: "Projects 섹션", pointer: "여기를 확인하세요" },
    ],
    reply: () => "전체 프로젝트는 Projects 섹션에 있어요. 카드를 누르면 상세 내용이 열려요.",
  },
  {
    key: "about",
    label: "자기소개",
    words: ["소개", "누구", "about", "자기소개", "프로필"],
    targets: () => [
      { selector: '.nav-link[href="#about"]', place: "상단 메뉴의 [About]" },
      { selector: ".about-intro", place: "About 섹션의 자기소개", pointer: "여기를 확인하세요" },
    ],
    reply: () => "자기소개는 About 섹션에서 볼 수 있어요.",
  },
];

/* 상태 */
let guiderPanel = null;
let guiderLauncher = null;
let guiderMessages = null;
let guiderInput = null;
let guiderOverlay = null;
let guiderActiveTarget = null;
let guiderTrackFrame = null;
let guiderBusy = false;
let guiderPendingIntent = null; // 프로젝트 재질문 중인 의도
let guiderInfoWatch = null; // 정보 안내: 대상이 화면에 들어오길 기다리는 rAF id
let guiderInfoNavHandler = null; // 정보 안내: 메뉴 클릭 감지 핸들러
let guiderInfoToken = 0; // 새 질문이 오면 증가 → 이전 안내의 늦은 형광펜 방지

/**
 * Guider 데모 초기화 — 런처 버튼 + 채팅 패널 + 안내 오버레이 생성
 */
function initGuider() {
  const root = document.createElement("div");
  root.className = "guider-root";
  root.innerHTML = `
    <div class="guider-panel" role="dialog" aria-label="Guider 데모 채팅" aria-hidden="true">
      <div class="guider-header">
        <img class="guider-header-logo" src="images/project/logo/guider.png" alt="">
        <strong class="guider-header-title">Guider</strong>
        <span class="guider-header-divider">|</span>
        <span class="guider-header-site">PSH.DEV</span>
        <button type="button" class="guider-close" aria-label="Guider 닫기"><i class="fas fa-times"></i></button>
      </div>
      <div class="guider-messages" aria-live="polite">
        <div class="guider-welcome">
          <img class="guider-welcome-logo" src="images/project/logo/guider.png" alt="">
          <h3 class="guider-welcome-title">무엇을 도와드릴까요?</h3>
          <p class="guider-welcome-desc">현재 페이지에서 찾고 싶은 것이나<br>하고 싶은 작업을 자유롭게 물어보세요.</p>
          <div class="guider-suggestions"></div>
        </div>
      </div>
      <form class="guider-form">
        <div class="guider-input-box">
          <textarea class="guider-input" rows="1" placeholder="어떤 것을 찾고 계신가요?" maxlength="80" aria-label="질문 입력"></textarea>
          <button type="button" class="guider-mic" aria-label="음성 입력"><i class="fas fa-microphone"></i></button>
          <button type="submit" class="guider-send" aria-label="보내기"><i class="fas fa-arrow-down"></i></button>
        </div>
        <p class="guider-note">Enter로 전송 · Shift+Enter로 줄바꿈</p>
      </form>
    </div>
    <button type="button" class="guider-launcher" aria-label="Guider 데모 열기" aria-expanded="false">
      <img src="images/project/logo/guider.png" alt="">
    </button>
  `;
  document.body.appendChild(root);

  guiderOverlay = document.createElement("div");
  guiderOverlay.className = "guider-overlay";
  guiderOverlay.innerHTML = `
    <div class="guider-highlight"></div>
    <div class="guider-pointer">
      <div class="guider-pointer-bubble">
        <img class="guider-pointer-logo" src="images/project/logo/guider.png" alt="">
        <span class="guider-pointer-label">여기를 클릭하세요</span>
      </div>
    </div>
  `;
  document.body.appendChild(guiderOverlay);

  guiderPanel = root.querySelector(".guider-panel");
  guiderLauncher = root.querySelector(".guider-launcher");
  guiderMessages = root.querySelector(".guider-messages");
  guiderInput = root.querySelector(".guider-input");

  renderGuiderSuggestions(root.querySelector(".guider-suggestions"));

  guiderLauncher.addEventListener("click", () => toggleGuiderPanel());
  root.querySelector(".guider-close").addEventListener("click", () => toggleGuiderPanel(false));

  const form = root.querySelector(".guider-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = guiderInput.value.trim();
    if (!text) return;
    guiderInput.value = "";
    resizeGuiderInput();
    handleGuiderQuestion(text);
  });

  // Enter 전송, Shift+Enter 줄바꿈 (한글 조합 중 Enter 는 무시)
  guiderInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  guiderInput.addEventListener("input", resizeGuiderInput);

  // 재질문 선택지(프로젝트 버튼) 클릭 → 해당 프로젝트로 이어서 안내
  guiderMessages.addEventListener("click", (e) => {
    const choice = e.target.closest(".guider-choice");
    if (!choice || guiderBusy) return;
    choice.closest(".guider-choices").classList.add("answered");
    choice.classList.add("selected");
    handleGuiderQuestion(choice.dataset.title);
  });

  // 음성 입력은 데모에서 미지원
  root.querySelector(".guider-mic").addEventListener("click", () => {
    hideGuiderWelcome();
    addGuiderMessage("bot", "데모 버전에서는 음성 입력을 지원하지 않아요. 텍스트로 물어봐 주세요 🙂");
  });

  // 안내 중에는 어디든 클릭하거나 ESC 를 누르면 안내 종료 (패널 내부 클릭은 제외)
  document.addEventListener(
    "click",
    (e) => {
      if (!guiderActiveTarget || root.contains(e.target)) return;
      clearGuiderPointer();
    },
    true,
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && guiderActiveTarget) clearGuiderPointer();
  });
}

/** 예시 질문 카드 렌더링 */
function renderGuiderSuggestions(container) {
  container.innerHTML = guiderSuggestionsData
    .map(
      (text) =>
        `<button type="button" class="guider-example" data-question="${text}"><span class="guider-example-label">예시</span><span class="guider-example-text">"${text}"</span></button>`,
    )
    .join("");

  container.addEventListener("click", (e) => {
    // 바로 전송하지 않고 입력창에 채워 넣음 → 사용자가 전송 버튼/Enter 로 보냄
    const card = e.target.closest(".guider-example");
    if (!card) return;
    guiderInput.value = card.dataset.question;
    resizeGuiderInput();
    guiderInput.focus();
    guiderInput.setSelectionRange(guiderInput.value.length, guiderInput.value.length);
  });
}

/** 첫 대화가 시작되면 환영 화면 제거 */
function hideGuiderWelcome() {
  const welcome = guiderMessages.querySelector(".guider-welcome");
  if (welcome) welcome.remove();
}

/** 입력창 높이를 내용에 맞게 (최대 4줄) */
function resizeGuiderInput() {
  guiderInput.style.height = "auto";
  guiderInput.style.height = `${Math.min(guiderInput.scrollHeight, 96)}px`;
}

/** 패널 열기/닫기 */
function toggleGuiderPanel(force) {
  const open = typeof force === "boolean" ? force : !guiderPanel.classList.contains("open");
  guiderPanel.classList.toggle("open", open);
  guiderPanel.setAttribute("aria-hidden", String(!open));
  guiderLauncher.classList.toggle("is-open", open);
  guiderLauncher.setAttribute("aria-expanded", String(open));
  if (open) {
    guiderLauncher.classList.add("seen");
    setTimeout(() => guiderInput.focus(), 200);
  }
}

/** 채팅 메시지 추가 (html=true 는 내부 고정 문구에만 사용) */
function addGuiderMessage(role, content, html = false) {
  const bubble = document.createElement("div");
  bubble.className = `guider-msg guider-msg-${role}`;
  if (html) {
    bubble.innerHTML = content;
  } else {
    bubble.textContent = content;
  }
  guiderMessages.appendChild(bubble);
  guiderMessages.scrollTop = guiderMessages.scrollHeight;
  return bubble;
}

/** 질문 처리: 분석 연출 → 의도 매칭 → 안내 */
async function handleGuiderQuestion(text) {
  if (guiderBusy) return;
  guiderBusy = true;
  clearGuiderPointer();
  clearGuiderInfo();
  hideGuiderWelcome();
  addGuiderMessage("user", text);

  let intent = matchGuiderIntent(text);
  const projectId = detectGuiderProject(text);

  // 직전에 "어떤 프로젝트?"를 물었고, 이번 답에 프로젝트 이름만 있으면 그 의도로 이어서 안내
  if (!intent && projectId && guiderPendingIntent) intent = guiderPendingIntent;
  guiderPendingIntent = null;
  const clickableCount = document.querySelectorAll("a, button, input, select, textarea, [role='button']").length;

  // 실제 Guider 의 처리 단계를 짧게 보여주는 연출
  const thinking = addGuiderMessage("bot", "", true);
  thinking.classList.add("guider-msg-thinking");
  const steps = [
    `🔍 현재 페이지 DOM 분석 중… (클릭 가능한 요소 ${clickableCount}개)`,
    `🧠 질문 의도 파악 중…${intent ? ` → <b>${intent.label}</b>` : ""}`,
    "🎯 화면에서 클릭할 요소 찾는 중…",
  ];
  for (const step of steps) {
    thinking.innerHTML = step;
    guiderMessages.scrollTop = guiderMessages.scrollHeight;
    await guiderWait(520);
  }
  thinking.remove();

  if (!intent) {
    addGuiderMessage(
      "bot",
      "음, 어떤 걸 찾으시는지 잘 모르겠어요 🤔<br>이런 걸 물어볼 수 있어요: <b>전화번호 · 이메일 · 학력 · 논문 · 수상 · 수료증 · 특허 · 시연 영상 · 이력서 · GitHub · 블로그 · 학점 · 기술 스택</b>",
      true,
    );
    guiderBusy = false;
    return;
  }

  // 여러 프로젝트에 해당하는 질문인데 프로젝트를 말하지 않았으면 재질문
  if (intent.askProject && !projectId) {
    askGuiderProject(intent);
    guiderBusy = false;
    return;
  }

  // 정보 질문: 그 정보가 있는 곳까지 클릭 안내 → 화면에 보이면 형광펜 표시
  if (intent.info) {
    const infoEls = intent.info.find();
    if (!infoEls.length) {
      addGuiderMessage("bot", "지금 화면에서 해당 정보를 찾지 못했어요.");
      guiderBusy = false;
      return;
    }
    addGuiderMessage(
      "bot",
      `${intent.reply(infoEls)}<span class="guider-msg-place"><i class="fas fa-location-arrow"></i>${intent.info.place}</span>`,
      true,
    );
    await showGuiderInfo(intent.info, infoEls);
    guiderBusy = false;
    return;
  }

  const targetProjectId = projectId || GUIDER_DEFAULT_PROJECT_ID;
  const candidates = intent.targets(targetProjectId);
  const chosen = pickGuiderTarget(candidates);
  if (!chosen) {
    addGuiderMessage("bot", "지금 화면에서 해당 요소를 찾지 못했어요. 잠시 후 다시 시도해 주세요.");
    guiderBusy = false;
    return;
  }

  const project = projectsData.find((p) => p.id === targetProjectId);
  addGuiderMessage(
    "bot",
    `${intent.reply(project ? project.title : "Guider")}<span class="guider-msg-place"><i class="fas fa-location-arrow"></i>${chosen.place}</span>`,
    true,
  );

  await showGuiderPointer(chosen);
  guiderBusy = false;
}

/** "어떤 프로젝트의 ~을 보고 싶으세요?" 재질문 + 프로젝트 선택 버튼 */
function askGuiderProject(intent) {
  const ask = intent.askProject;
  const rank = (p) => {
    const i = GUIDER_PRIORITY_PROJECT_IDS.indexOf(p.id);
    return i < 0 ? GUIDER_PRIORITY_PROJECT_IDS.length + projectsData.indexOf(p) : i;
  };
  const projects = projectsData.filter((p) => ask.has(p)).sort((a, b) => rank(a) - rank(b));

  const choices = projects
    .map(
      (p) => `
        <button type="button" class="guider-choice" data-title="${p.title}">
          <img class="${p.logo ? "" : "is-thumb"}" src="${p.logo || p.image}" alt="">
          <span class="guider-choice-name">${p.title}</span>
          <span class="guider-choice-count">${ask.count(p)}</span>
        </button>`,
    )
    .join("");

  addGuiderMessage(
    "bot",
    `${ask.noun}은 여러 프로젝트에 있어요. <b>어떤 프로젝트</b>의 ${ask.noun}을 보고 싶으세요?<div class="guider-choices">${choices}</div>`,
    true,
  );
  guiderPendingIntent = intent;
}

/** projects.js 의 projectAssets 에서 자료 개수 조회 (수료증 등) */
function getGuiderAssetCount(project, key) {
  const assets = typeof projectAssets !== "undefined" ? projectAssets[project.id] : null;
  return assets && assets[key] ? assets[key].length : 0;
}

/** 키워드 점수로 의도 매칭 (가장 많이 일치한 의도) */
function matchGuiderIntent(text) {
  const normalized = text.toLowerCase().replace(/\s+/g, "");
  let best = null;
  let bestScore = 0;

  guiderIntentsData.forEach((intent) => {
    const score = intent.words.reduce((sum, word) => sum + (normalized.includes(word) ? word.length : 0), 0);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  });
  return best;
}

/** 질문 속 프로젝트 이름 감지 (없으면 null) */
function detectGuiderProject(text) {
  const normalized = text.toLowerCase().replace(/\s+/g, "");
  const found = guiderProjectKeywords.find((p) => p.words.some((w) => normalized.includes(w)));
  return found ? found.id : null;
}

/** 후보 중 현재 화면에 보이는 요소를 우선 선택, 없으면 존재하는 첫 후보 */
function pickGuiderTarget(candidates) {
  const usable = candidates.filter((c) => document.querySelector(c.selector) || c.projectId);
  return usable.find((c) => isGuiderInView(document.querySelector(c.selector))) || usable[0] || null;
}

/** 요소가 현재 뷰포트 안에 보이는지 (오프캔버스 메뉴·다른 페이지 카드 제외) */
function isGuiderInView(el) {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  const navbar = document.querySelector(".navbar");
  const top = el.closest(".navbar") ? 0 : navbar ? navbar.offsetHeight : 0;
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.top >= top &&
    rect.bottom <= window.innerHeight &&
    rect.left >= 0 &&
    rect.right <= window.innerWidth
  );
}

/** 대상 요소로 스크롤한 뒤 화살표·하이라이트 표시 */
async function showGuiderPointer(target) {
  // Projects 카드가 다른 페이지(슬라이드)에 있으면 먼저 해당 페이지로 이동
  if (target.projectId) moveGuiderProjectPage(target.projectId);

  const el = document.querySelector(target.selector);
  if (!el) return;

  // 모바일이거나 패널이 대상을 가리면 패널을 접어 둔다
  if (window.innerWidth <= MOBILE_BREAKPOINT) toggleGuiderPanel(false);

  if (!isGuiderInView(el)) {
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY - window.innerHeight / 2 + rect.height / 2;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    await waitGuiderScrollEnd();
  }

  if (guiderPanel.classList.contains("open") && isGuiderOverlapping(el, guiderPanel)) {
    toggleGuiderPanel(false);
  }

  setGuiderPointerLabel(target.pointer || "여기를 클릭하세요");
  guiderActiveTarget = el;
  guiderOverlay.classList.add("active");
  trackGuiderPointer();
}

/** 화살표 위 말풍선 문구 (클릭 대상이 아니면 "여기를 확인하세요" 등) */
function setGuiderPointerLabel(text) {
  guiderOverlay.querySelector(".guider-pointer-label").textContent = text;
}

/** About 기본 정보에서 라벨(연락처·이메일 등)에 해당하는 값 요소 */
function findGuiderInfoValue(label) {
  const item = [...document.querySelectorAll(".info-list .info-content")].find(
    (el) => el.querySelector(".label") && el.querySelector(".label").textContent.trim() === label,
  );
  // 값 + 보조 정보(예: 병역 기간)까지 함께 형광펜
  return item ? [...item.querySelectorAll(".value, .value-sub")] : [];
}

/** 학점 카드(총 평균·전공 평균)의 숫자와 "/ 4.5" 요소 */
function findGuiderGpaValue(label) {
  const card = [...document.querySelectorAll(".gpa-card")].find(
    (el) => el.querySelector(".gpa-label") && el.querySelector(".gpa-label").textContent.trim() === label,
  );
  return card ? [...card.querySelectorAll(".gpa-number, .gpa-max")] : [];
}

/** 여러 요소의 텍스트를 공백으로 이어 붙임 (예: "3.95 / 4.5") */
function getGuiderText(els) {
  return els.map((el) => el.textContent.trim()).join(" ");
}

/**
 * 정보 안내
 * - 이미 보이면 바로 형광펜
 * - 안 보이면 상단 메뉴(About 등)에 화살표 → 사용자가 눌러 정보가 화면에 들어오면 형광펜
 * - 메뉴가 숨겨진 화면(모바일)이면 직접 스크롤 후 형광펜
 */
async function showGuiderInfo(info, els) {
  const first = els[0];
  if (isGuiderInView(first)) {
    markGuiderInfo(els);
    return;
  }

  const nav = document.querySelector(info.nav);
  if (!nav || !isGuiderInView(nav)) {
    if (window.innerWidth <= MOBILE_BREAKPOINT) toggleGuiderPanel(false);
    await scrollGuiderIntoView(first);
    markGuiderInfo(els);
    return;
  }

  // 1단계: 메뉴 클릭 안내
  setGuiderPointerLabel("여기를 클릭하세요");
  guiderActiveTarget = nav;
  guiderOverlay.classList.add("active");
  trackGuiderPointer();

  // 2단계: 정보가 화면에 들어오면 (스크롤이 멈춘 뒤) 형광펜
  const started = Date.now();
  const token = guiderInfoToken;
  let done = false;
  const finish = async () => {
    if (done) return;
    done = true;
    clearGuiderInfoWatch();
    clearGuiderPointer();
    await waitGuiderScrollEnd();
    if (token !== guiderInfoToken) return;
    if (!isGuiderInView(first)) await scrollGuiderIntoView(first);
    if (token !== guiderInfoToken) return;
    markGuiderInfo(els);
  };
  const watch = () => {
    if (isGuiderInView(first)) {
      finish();
    } else if (Date.now() - started < 30000) {
      guiderInfoWatch = requestAnimationFrame(watch);
    } else {
      clearGuiderInfoWatch();
    }
  };
  guiderInfoWatch = requestAnimationFrame(watch);

  // 메뉴를 눌렀는데 섹션 위치상 정보가 화면 밖이면, 스크롤이 끝난 뒤 정보 쪽으로 맞춰 준다
  guiderInfoNavHandler = () => finish();
  nav.addEventListener("click", guiderInfoNavHandler, { once: true });
  guiderInfoNavHandler.nav = nav;
}

/** 요소가 화면 가운데 오도록 스크롤 */
async function scrollGuiderIntoView(el) {
  const rect = el.getBoundingClientRect();
  const top = rect.top + window.scrollY - window.innerHeight / 2 + rect.height / 2;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  await waitGuiderScrollEnd();
}

/** 형광펜 연출: 텍스트를 <mark> 로 감싸 왼쪽→오른쪽으로 칠해지게 함 */
function markGuiderInfo(els) {
  removeGuiderMarks();
  els.forEach((el, i) => {
    const mark = document.createElement("mark");
    mark.className = "guider-mark";
    mark.style.animationDelay = `${i * 0.35}s`;
    while (el.firstChild) mark.appendChild(el.firstChild);
    el.appendChild(mark);
  });
}

/** 형광펜 제거 (<mark> 를 풀어 원래 텍스트로) */
function removeGuiderMarks() {
  document.querySelectorAll("mark.guider-mark").forEach((mark) => {
    const parent = mark.parentNode;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    mark.remove();
  });
}

/** 정보 안내 감시 중단 */
function clearGuiderInfoWatch() {
  cancelAnimationFrame(guiderInfoWatch);
  guiderInfoWatch = null;
  if (guiderInfoNavHandler) {
    guiderInfoNavHandler.nav.removeEventListener("click", guiderInfoNavHandler);
    guiderInfoNavHandler = null;
  }
}

/** 정보 안내 전체 정리 (감시 + 형광펜) */
function clearGuiderInfo() {
  guiderInfoToken++;
  clearGuiderInfoWatch();
  removeGuiderMarks();
}

/** 프로젝트 슬라이더를 해당 카드가 보이는 페이지로 이동 (projects.js 상태 사용) */
function moveGuiderProjectPage(projectId) {
  const index = projectsData.findIndex((p) => p.id === projectId);
  if (index < 0) return;
  if (isMobileMode) {
    mobileCurrentIndex = index;
  } else {
    currentPage = Math.floor(index / cardsPerPage);
  }
  updateUI();
}

/** 매 프레임 대상 위치를 따라가며 화살표·하이라이트 갱신 */
function trackGuiderPointer() {
  cancelAnimationFrame(guiderTrackFrame);
  const highlight = guiderOverlay.querySelector(".guider-highlight");
  const pointer = guiderOverlay.querySelector(".guider-pointer");

  // 안내를 띄울 때마다 말풍선 등장 애니메이션을 처음부터 다시 재생
  const bubble = pointer.querySelector(".guider-pointer-bubble");
  bubble.style.animation = "none";
  void bubble.offsetWidth;
  bubble.style.animation = "";

  const update = () => {
    if (!guiderActiveTarget) return;
    const rect = guiderActiveTarget.getBoundingClientRect();
    const pad = 5;

    highlight.style.left = `${rect.left - pad}px`;
    highlight.style.top = `${rect.top - pad}px`;
    highlight.style.width = `${rect.width + pad * 2}px`;
    highlight.style.height = `${rect.height + pad * 2}px`;

    // 위쪽 공간이 부족하면 말풍선을 아래에 두고 꼬리가 위를 가리킨다
    const below = rect.top < 90;
    pointer.classList.toggle("below", below);

    // 말풍선은 화면 안에 머물게 하고, 꼬리는 대상 가운데를 계속 가리키도록 보정
    const targetX = rect.left + rect.width / 2;
    const half = pointer.offsetWidth / 2 || 90;
    const centerX = Math.min(Math.max(targetX, half + 12), window.innerWidth - half - 12);
    pointer.style.left = `${centerX}px`;
    pointer.style.setProperty("--tail-shift", `${targetX - centerX}px`);
    pointer.style.top = below ? `${rect.bottom + pad + 14}px` : `${rect.top - pad - 14}px`;

    guiderTrackFrame = requestAnimationFrame(update);
  };
  update();
}

/** 안내 종료 */
function clearGuiderPointer() {
  guiderActiveTarget = null;
  cancelAnimationFrame(guiderTrackFrame);
  if (guiderOverlay) guiderOverlay.classList.remove("active");
}

/** 두 요소가 화면상에서 겹치는지 */
function isGuiderOverlapping(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();
  return !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
}

/** 스크롤이 멈출 때까지 대기 (최대 1.5초) */
function waitGuiderScrollEnd() {
  return new Promise((resolve) => {
    let last = window.scrollY;
    let still = 0;
    const started = Date.now();
    const check = () => {
      if (window.scrollY === last) {
        still++;
      } else {
        still = 0;
        last = window.scrollY;
      }
      if (still >= 6 || Date.now() - started > 1500) {
        resolve();
      } else {
        requestAnimationFrame(check);
      }
    };
    requestAnimationFrame(check);
  });
}

/** 지정 시간 대기 */
function guiderWait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

window.initGuider = initGuider;
