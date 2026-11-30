/* ===================================
   Hero Projects JS - 메인 왼쪽 대표 프로젝트 성과 패널
   =================================== */

const heroProjectIds = [13, 1, 14]; // 노출 순서: Guider → IEUM → RE:FACTORY

/** 대표 프로젝트 패널 초기화 (이름·성과는 projectsData 에서 읽음) */
function initHeroProjects() {
  const panel = document.querySelector("#heroProjects");
  if (!panel) return;

  const projects = heroProjectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  panel.innerHTML =
    `<h2 class="hero-projects-title">주요 프로젝트</h2>` +
    projects.map(renderHeroProject).join("");

  // 성과 버튼(.hero-project-result)은 projects.js 의 버튼 핸들러가 처리
  panel.addEventListener("click", (e) => {
    const button = e.target.closest(".hero-project-main");
    if (!button) return;

    const project = projects.find((p) => p.id === parseInt(button.dataset.id, 10));
    if (project.hasDetailModal) {
      openProjectModal(project);
    } else {
      scrollToProjectCard(project.id);
    }
  });
}

/** 대표 프로젝트 카드 HTML 생성 */
function renderHeroProject(project) {
  const results = getAchievementItems(project)
    .map(
      (item) =>
        `<button type="button" class="hero-project-result achievement-${item.key}" data-project-id="${project.id}" data-action="${item.key}" aria-label="${project.title} ${item.label} ${item.count}${item.unit} 보기"><i class="${item.icon}"></i>${item.label} ${item.count}${item.unit}</button>`,
    )
    .join("");

  return `
    <div class="hero-project">
      <button type="button" class="hero-project-main" data-id="${project.id}" aria-label="${project.title} - ${project.tagline}, 프로젝트 보기">
        <span class="hero-project-logo"><img src="${project.logo}" alt=""></span>
        <span class="hero-project-text">
          <span class="hero-project-name">${project.title}</span>
          <span class="hero-project-tagline">${project.tagline}</span>
        </span>
        <i class="fas fa-chevron-right hero-project-arrow"></i>
      </button>
      <div class="hero-project-results">${results}</div>
    </div>
  `;
}

/** 상세 모달이 없는 프로젝트: Projects 섹션의 해당 카드 위치로 이동 */
function scrollToProjectCard(projectId) {
  const index = projectsData.findIndex((p) => p.id === projectId);
  if (isMobileMode) {
    mobileCurrentIndex = index;
  } else {
    currentPage = Math.floor(index / cardsPerPage);
  }
  updateUI();

  const section = document.querySelector("#projects");
  const navbar = document.querySelector(".navbar");
  window.scrollTo({
    top: section.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight,
    behavior: "smooth",
  });
}

window.initHeroProjects = initHeroProjects;
