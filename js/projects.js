/* ===================================
   Projects JS
   =================================== */

const projectsData = [
  {
    id: 1,
    title: "IEUM",
    subtitle: "생체전류 데이터로 체질을 분석하고, 일상까지 연결하는 맞춤형 헬스케어 플랫폼",
    description:
      "생체전류 데이터로 체질을 분석하고, 일상까지 연결하는 맞춤형 헬스케어 플랫폼",
    tech: ["Spring Boot", "React", "MySQL", "Python", "AWS"],
    image: "images/project/main/ieum.png",
    logo: "images/project/logo/ieum.png",
    tagline: "생체전류 AI 체질 분석",
    hasPaper: true,
    hasAward: true,
    hasCertificate: true,
    hasPatent: false,
    achievements: { award: 4, paper: 2 },
    status: null,
    hasDetailModal: true,
    detailData: {
      highlight: "IEUM은 한의학의 사상체질 이론을 데이터와 소프트웨어 기술로 재해석한 맞춤형 헬스케어 웹 애플리케이션이다. AcuBeam-III 기기를 이용해 손바닥의 신장·비장·폐·심장·간·방광에 대응하는 6개 지점의 생체전류를 측정하고, 측정 데이터를 기반으로 사용자의 체질을 분석한다. 단순히 체질 판별 결과만 보여주는 것에서 끝나지 않고, 측정 기록 시각화와 체질별 음식·운동·생활습관 추천, 건강 미션 시스템까지 연결하여 사용자가 자신의 체질을 이해하고 일상 속 건강관리로 이어갈 수 있도록 설계했다.",
      techCategories: [
        {
          category: "Frontend",
          icon: "fab fa-react",
          items: ["React", "JavaScript"]
        },
        {
          category: "Backend",
          icon: "fas fa-leaf",
          items: ["Spring Boot", "Flask"]
        },
        {
          category: "Database",
          icon: "fas fa-database",
          items: ["MySQL"]
        },
        {
          category: "AI / Data",
          icon: "fas fa-brain",
          items: ["Python", "Pandas", "scikit-learn", "KNN"]
        },
        {
          category: "Infrastructure / Collaboration",
          icon: "fab fa-aws",
          items: ["AWS", "GitHub", "Notion"]
        }
      ],
      overview: [
        "IEUM은 질병이 발생한 이후 치료하는 방식에서 나아가, 개인이 자신의 건강 상태를 이해하고 지속적으로 관리할 수 있는 서비스를 만들기 위해 시작한 프로젝트입니다.",
        "기존 사상체질 진단이 설문이나 전문가의 판단에 크게 의존한다는 점에서 출발하여, 손바닥 6개 지점에서 측정되는 생체전류 데이터를 정량적으로 분석하고 머신러닝을 통해 체질을 분류하는 방법을 구현했습니다.",
        "또한 분석 결과를 단순한 체질명으로 제공하는 것이 아니라 사용자의 측정 기록을 시각화하고, 체질별 음식·운동·생활습관 추천과 건강 미션까지 연결하여 실제 생활에서 활용할 수 있는 디지털 헬스케어 서비스로 확장했습니다."
      ],
      team: {
        period: "2025.01 – 2025.12",
        members: "총 3명 (PM · FE · BE · AI)",
        position: "팀장(PM) · AI 엔지니어",
        contribution: "40%",
        tasks: [
          "프로젝트 기획·일정 관리, 데이터 수집 → 모델링 → 웹 연동으로 이어지는 전체 데이터 흐름 설계",
          "생체전류 데이터 수집 절차 표준화와 전처리(이상치 제거·정규화)",
          "KNN 체질 분류 모델 구현과 Accuracy·Precision·Recall·F1-score 기반 모델 평가",
          "main / develop / feature 브랜치 전략과 Pull Request·코드 리뷰 협업 체계 운영"
        ]
      },
      metrics: [
        { value: "0.73 → 0.83", label: "체질 분류 평균 F1-score", note: "K값·가중치 튜닝" },
        { value: "6개 지점", label: "생체전류 측정 부위", note: "왼손·오른손 각각" },
        { value: "95.8%", label: "이해 도움 긍정 응답", note: "성인 120명 · 설문 UI 연구" },
        { value: "100개", label: "체질별 건강 미션", note: "매일 4개 무작위 제공" },
        { value: "12개월", label: "개발 기간", note: "2025.01 – 2025.12 · AWS 배포" }
      ],
      problemFlow: [
        {
          label: "발견",
          text: "질병이 생긴 뒤 치료하는 방식으로는 개인이 평소 자신의 건강 상태를 이해하고 꾸준히 관리하기 어렵다는 점에서 출발했습니다."
        },
        {
          label: "기존 방식의 한계",
          text: "사상체질 진단은 설문이나 전문가의 주관적 판단에 크게 의존해 결과가 일정하지 않았고, 체질을 알더라도 일상의 건강관리로 이어 주는 도구가 부족했습니다."
        },
        {
          label: "바꾼 것",
          text: "손바닥 6개 지점의 생체전류를 정량 데이터로 측정하고 머신러닝으로 체질을 분류했습니다. 결과를 체질명으로 끝내지 않고 측정 기록 그래프, 음식·운동·생활습관 추천, 매일 바뀌는 건강 미션까지 이어지게 했습니다."
        },
        {
          label: "검증",
          text: "교수·현업자·학생을 대상으로 서비스를 시연해 피드백을 받았고, 전문가에게 체질을 진단받은 일부 사용자에게서 같은 체질 결과를 확인했습니다."
        }
      ],
      techDecisions: [
        {
          tech: "KNN (scikit-learn)",
          reason: "새 사용자의 생체전류 패턴을 기존 체질 데이터와 유클리드 거리로 직접 비교해, \"어느 체질의 측정값과 가장 가까운지\"로 분류합니다. K값과 거리 가중치를 바꿔 가며 교차 검증으로 성능을 끌어올렸습니다."
        },
        {
          tech: "Python · Pandas",
          reason: "장기별 평균·표준편차·분포를 빠르게 분석하고, 이상치 제거와 정규화를 거쳐 분류 모델에 바로 넣을 수 있는 데이터셋을 만들기 위해 사용했습니다."
        },
        {
          tech: "MySQL",
          reason: "측정값·측정 일자·사용자 정보·체질이 서로 연결된 데이터라 관계형 DB로 구조를 설계했고, 날짜별 기록 조회와 웹 입력 페이지에 그대로 연동했습니다."
        },
        {
          tech: "React · Spring Boot · AWS",
          reason: "측정 → 분석 → 추천 → 미션까지 이어지는 화면과 API를 나눠 개발하고, AWS에 배포해 시연과 피드백 수집에 실제 서비스로 사용했습니다."
        }
      ],
      details: [
        {
          title: "생체전류 데이터 수집",
          icon: "fas fa-heartbeat",
          content: "AcuBeam-III 기기를 활용해 손바닥에서 신장·비장·폐·심장·간·방광에 대응하는 6개 지점의 생체전류를 측정했습니다. 측정 환경에 따른 오차를 줄이기 위해 반복 측정을 진행하고 온도·습도·시간대 등의 영향을 확인하여 데이터 수집 절차를 정리했습니다. 측정 데이터는 CSV 형태로 가공하여 이후 통계 분석과 체질 분류 알고리즘에서 활용할 수 있도록 구성했습니다."
        },
        {
          title: "데이터 관리 및 전처리",
          icon: "fas fa-database",
          content: "사용자가 측정한 장기별 생체전류 값을 웹에서 직접 입력할 수 있도록 입력 페이지를 구현하고 MySQL 데이터베이스와 연동했습니다. 측정값과 측정 일자, 사용자 정보, 체질 등의 데이터를 관리할 수 있도록 DB 구조를 설계했으며, 저장된 데이터를 Python과 Pandas를 이용해 분석했습니다. 장기별 평균·표준편차·분포를 확인하고 이상치 제거 및 정규화를 수행하여 체질 분류에 활용할 수 있는 데이터셋을 구축했습니다."
        },
        {
          title: "KNN 기반 체질 분류",
          icon: "fas fa-circle-nodes",
          content: "수집한 생체전류 데이터를 기반으로 KNN(K-Nearest Neighbors) 알고리즘을 적용하여 사용자의 생체전류 패턴과 가장 유사한 체질을 분류하도록 구현했습니다. scikit-learn을 활용해 모델을 구성하고 유클리드 거리를 기반으로 기존 체질 데이터와 새로운 사용자의 데이터를 비교했습니다. K값을 3~15 범위에서 변경하며 교차 검증을 수행하고 Accuracy, Precision, Recall, F1-score를 비교했으며, 가중치 방식도 함께 조정했습니다. 그 결과 보고서 기준 평균 F1-score를 0.73에서 0.83까지 개선했습니다."
        },
        {
          title: "생체전류 데이터 시각화",
          icon: "fas fa-chart-line",
          content: "사용자가 입력한 왼손·오른손의 장기별 생체전류 값을 그래프로 시각화하여 현재 측정 패턴을 직관적으로 확인할 수 있도록 구현했습니다. 또한 날짜별 과거 측정 기록을 조회할 수 있도록 구성하여 사용자가 이전 데이터와 현재 데이터를 확인할 수 있게 했습니다. 결과 그래프를 PNG 파일로 저장하는 기능도 제공하여 개인 건강 기록으로 활용할 수 있도록 했습니다."
        },
        {
          title: "체질 분석 결과 UI",
          icon: "fas fa-user-check",
          content: "AI가 분류한 태양인·태음인·소양인·소음인 결과를 단순 텍스트가 아닌 체질별 캐릭터와 함께 시각적으로 제공했습니다. 각 결과 페이지에서는 체질의 성격적 특징, 건강 및 신체 기능, 유의점, 체형 등의 정보를 카드 형태로 구성하여 사용자가 자신의 체질을 쉽게 이해할 수 있도록 설계했습니다. MBTI 결과 페이지처럼 사용자가 결과 자체를 흥미롭게 받아들일 수 있는 UX를 지향했습니다."
        },
        {
          title: "체질 맞춤형 추천 시스템",
          icon: "fas fa-utensils",
          content: "체질 판별 이후 사용자가 실제 생활에서 활용할 수 있도록 체질별 맞춤 추천 기능을 구현했습니다. 각 체질에 적합한 음식 재료와 피해야 할 재료를 제공하고, 추천 재료를 활용해 만들 수 있는 실제 음식과 레시피까지 연결했습니다. 이와 함께 체질별 생활습관과 운동 등을 제공하여 단순한 체질 판별 서비스를 넘어 개인 맞춤형 건강관리 플랫폼으로 확장했습니다."
        },
        {
          title: "체질 기반 건강 미션",
          icon: "fas fa-seedling",
          content: "사용자가 서비스를 지속적으로 활용할 수 있도록 마이페이지에 체질 기반 건강 미션 시스템을 구현했습니다. 체질별 100개의 건강 미션을 데이터베이스에 구성하고 매일 무작위로 4개의 미션을 제공하도록 설계했습니다. 사용자가 미션을 완료하면 화면의 식물이 새싹 → 줄기 → 꽃 → 열매 순서로 성장하며, 모든 미션을 완료하면 체질별 성취 뱃지를 획득할 수 있도록 구현했습니다. 이를 통해 건강관리 과정에 게임 요소를 적용하여 지속적인 참여를 유도했습니다."
        },
        {
          title: "Web Service Architecture",
          icon: "fas fa-sitemap",
          content: "Frontend는 React, Backend는 Spring Boot를 중심으로 구성하고 MySQL을 데이터베이스로 사용했습니다. 사용자가 웹에서 생체전류 데이터를 입력하면 서버를 통해 데이터가 저장되고, 체질 분석 알고리즘의 결과를 다시 웹에서 확인할 수 있도록 전체 데이터 흐름을 연결했습니다. 프로젝트 과정에서는 GitHub의 main / develop / feature 브랜치를 기반으로 협업하고 Pull Request와 코드 리뷰를 통해 코드를 관리했습니다."
        }
      ],
      troubleShooting: [
        {
          title: "체질 분류 성능 개선",
          problem: "초기 KNN 모델의 평균 F1-score가 0.73에 그쳐, 체질에 따라 분류 결과가 흔들렸습니다.",
          cause: "생체전류 값은 측정 환경과 개인차에 따라 분포가 크게 달라, 이웃 수(K)와 거리 가중치 설정에 따라 결과가 민감하게 바뀌었습니다.",
          solution: "K값을 3~15 범위에서 바꿔 가며 교차 검증을 수행하고, 균등 가중치와 거리 기반 가중치를 비교해 최적 조합을 선택했습니다.",
          result: "평균 F1-score를 0.73에서 0.83으로 개선했습니다."
        }
      ],
      demoVideos: [
        "videos/ieum_demo_1.mp4"
      ],
      outcome: "AcuBeam-III 기반 생체전류 측정 및 데이터 수집 프로세스를 구축하고, KNN 하이퍼파라미터 튜닝을 통해 평균 F1-score를 0.73에서 0.83까지 개선했습니다. 생체전류 입력 → 데이터 저장 → 체질 분석 → 결과 시각화 → 맞춤 추천으로 이어지는 End-to-End 웹서비스를 구현했으며, 전문가에게 기존 체질을 진단받은 일부 사용자를 대상으로 한 프로젝트 내 비교 사례에서 동일한 체질 결과를 확인했습니다. 교수·현업자·학생을 대상으로 실제 서비스 시연 및 사용자 피드백을 수집했고, 체질별 음식·운동·생활습관 추천과 건강 미션·뱃지 시스템까지 서비스를 확장했습니다."
    },
    detail:
      "IEUM은 바이오 신호 기반 분석을 통해 개인의 체질과 건강 상태를 해석하고 맞춤형 솔루션을 제공하는 헬스케어 웹 서비스입니다.",
  },
  {
    id: 13,
    title: "Guider",
    subtitle: "설명하지 않고, 보여주는 웹 네비게이터",
    description:
      "DOM 구조를 분석해 사용자의 자연어 질문을 실제 클릭 위치로 안내하는 Zero-Config AI 크롬 확장 프로그램",
    tech: ["React", "Vite", "JavaScript", "Node.js", "Express", "Claude API", "Chrome Extension (Manifest V3)"],
    image: "images/project/main/guider.png",
    logo: "images/project/logo/guider.png",
    tagline: "클릭할 곳을 알려주는 AI",
    hasPaper: true,
    hasAward: true,
    hasCertificate: true,
    hasPatent: true,
    achievements: { award: 8, paper: 2, patent: 1 },
    status: null,
    hasDetailModal: true,
    detailData: {
      // 그림 중심 스토리 (js/detail-story.js 가 visual 별로 그림을 그림)
      story: [
        {
          visual: "overview",
          kicker: "프로젝트 개요",
          title: "설명하지 않고, 보여주는 웹 네비게이터",
          text: "Guider는 사용자가 \"주민등록등본 떼고 싶어요\"처럼 말로 물으면, 지금 보고 있는 페이지의 DOM 구조를 읽어 <b>눌러야 할 곳을 화면 위에 직접 표시</b>해 주는 크롬 확장 프로그램입니다. 웹사이트를 하나도 고치지 않고 어느 사이트에서나 동작합니다.",
          facts: [
            { label: "기간", value: "35주" },
            { label: "팀", value: "4명" },
            { label: "역할", value: "팀장(PM) · AI" },
            { label: "기여도", value: "40%" }
          ]
        },
        {
          visual: "quiz",
          kicker: "먼저, 질문 하나 드릴게요",
          title: "여기서 주민등록등본,<br>한 번에 발급받으실 수 있으세요?",
          text: "Guider는 이 질문에서 시작했습니다. 아래는 정부 민원 포털 화면입니다. 등본을 떼려면 어디를 눌러야 할까요? <b>직접 눌러 보세요.</b>",
          note: "※ 실제 화면을 단순화해 다시 그린 그림입니다."
        },
        {
          visual: "wander",
          kicker: "그런데 많은 사람은",
          title: "메뉴를 열고, 검색하고, 배너를 누르다<br>결국 창을 닫습니다",
          text: "디지털 취약계층의 웹 이용 실태를 조사하면서 이 장면을 반복해서 봤습니다. 그리고 이건 어르신만의 문제가 아니었습니다. 처음 쓰는 대학·병원·금융 사이트 앞에서는 누구나 같은 길을 헤맵니다.",
          stat: { value: "48.3%", label: "60~74세 중 복잡한 웹 디자인에 불편을 느끼는 비율" }
        },
        {
          visual: "insight",
          kicker: "그래서 알게 된 것",
          title: "사람들이 막히는 건 '무엇'이 아니라<br>'어디'였습니다",
          text: "사용자는 자신이 무엇을 해야 하는지 이미 알고 있습니다. 모르는 건 <b>지금 이 화면에서 그 버튼이 어디 있는지</b>입니다. 그렇다면 필요한 건 긴 설명이 아니라 손가락으로 가리켜 주는 일입니다."
        },
        {
          visual: "compare",
          kicker: "이미 있는 방법들은요?",
          title: "있었지만, 하나씩 아쉬웠습니다",
          options: [
            {
              name: "챗봇",
              art: '<div class="story-art-chat"><span>민원서비스 → 증명·발급 → 주민등록 메뉴로 이동하세요.</span></div>',
              limit: "글로만 설명해서, 결국 사용자가 메뉴를 다시 찾아야 함"
            },
            {
              name: "가이드 솔루션 (WalkMe 등)",
              art: '<div class="story-art-flow"><i></i><i></i><i></i><em>운영자 설정</em></div>',
              limit: "운영자가 시나리오를 미리 만들어야 하고, 화면이 바뀌면 다시 만들어야 함"
            },
            {
              name: "AI Agent",
              art: '<div class="story-art-agent"><i class="fas fa-robot"></i><i class="fas fa-arrow-pointer"></i><em>개인정보 · 결제</em></div>',
              limit: "대신 클릭해 주지만, 민감한 작업에서 오작동·정보 노출 위험"
            }
          ]
        },
        {
          visual: "guided",
          kicker: "Guider라면",
          title: "같은 화면에서, 묻기만 하면<br>눌러야 할 곳이 보입니다",
          text: "사이트를 고치지 않고 지금 페이지만 읽어서, 정답 버튼을 화면 위에 표시합니다. 클릭은 사용자가 직접 합니다. AI가 대신 행동하지 않기 때문에 개인정보·결제가 걸린 화면에서도 마지막 판단은 사용자에게 남습니다.",
          principles: [
            { icon: "fas fa-plug-circle-xmark", title: "Zero-Config", text: "SDK·사이트 수정 없이 어느 사이트에서나" },
            { icon: "fas fa-hand-pointer", title: "가리키기만", text: "클릭은 사용자가 직접" },
            { icon: "fas fa-circle-question", title: "애매하면 다시 묻기", text: "확신이 낮으면 틀리게 안내하지 않음" }
          ]
        },
        {
          visual: "pipeline",
          kicker: "어떻게 찾을까요?",
          title: "페이지 전체가 아니라<br>'누를 수 있는 것'만 AI에게 보여줍니다",
          text: "처음엔 DOM 전체를 LLM에 넘겼더니 느리고 비싸고, 엉뚱한 요소를 골랐습니다. 화면에 보이는 클릭 요소만 추려 이름표를 붙인 짧은 목록으로 바꾸자 정확도와 속도가 함께 좋아졌습니다.",
          steps: [
            { value: "1,015개", label: "페이지의 전체 요소", bar: 100 },
            { value: "56개", label: "보이는 클릭 후보만 추출 (94%↓)", bar: 6 },
            { value: "94%", label: "Claude가 질문과 매칭한 정확도" },
            { value: "1곳", label: "화면 위에 표시" }
          ],
          retry: "매칭 신뢰도가 낮으면 추측해서 가리키지 않고, 사용자에게 다시 물어봅니다."
        },
        {
          visual: "result",
          kicker: "그래서, 정말 찾았을까요?",
          title: "50명 모두 찾았습니다",
          text: "정부·대학 등 4개 사이트에서 사용자 50명과 직접 시연하고, Guider 사용 전·후를 비교했습니다.",
          numbers: [
            { value: "100%", label: "과업 성공률" },
            { value: "0.4회", label: "평균 오클릭" },
            { value: "4.6 / 5", label: "사용 만족도" },
            { value: "100%", label: "재사용 의사" }
          ]
        }
      ],
      team: {
        period: "2026.05 – 2026.12 (35주)",
        members: "총 4명 (PM(AI) · FE · BE · QA)",
        position: "팀장(PM) · AI 엔지니어",
        contribution: "40%",
        tasks: [
          "LLM 의미 매칭 엔진 설계·구현 (클릭 요소 추출 → LLM 매칭 → 신뢰도 기반 재질의)",
          "프롬프트 설계와 GPT·Gemini·Claude·Llama 모델 비교 평가",
          "팀 일정·방향 총괄, 발표 자료(PPT) 제작 및 대회·학회 발표"
        ]
      },
      techDecisions: [
        {
          tech: "Claude Sonnet",
          reason: "GPT·Gemini·Claude·Llama를 같은 웹 탐색 시나리오 100개로 비교해 정확도·응답 시간·호출당 비용을 측정했고, 정확도 94%로 가장 높은 Claude를 골랐습니다. Claude 안에서도 Haiku·Sonnet·Opus를 비교해, Opus와 정확도 차이는 2%p 수준이면서 호출 비용은 80% 낮은 Sonnet을 최종 선택했습니다."
        },
        {
          tech: "Chrome Extension (Manifest V3)",
          reason: "SDK 삽입이나 사이트 개편 없이 사용자가 방문하는 어느 사이트에서든 동작해야 했기 때문에(Zero-Config), 웹사이트가 아닌 브라우저 쪽에서 실행되는 확장 프로그램으로 만들었습니다."
        },
        {
          tech: "Shadow DOM",
          reason: "화살표 위젯을 남의 사이트 위에 띄우기 때문에, 그 사이트의 CSS와 서로 스타일이 섞이지 않도록 위젯을 Shadow DOM 안에 격리했습니다."
        },
        {
          tech: "Node.js · Express 프록시",
          reason: "확장 프로그램 코드는 누구나 열어 볼 수 있어 API 키를 넣을 수 없습니다. Express 서버가 Claude API 호출을 중계하도록 해 키를 서버에만 두었고, extension · sidepanel · server를 npm workspaces 모노레포로 묶어 함께 관리했습니다."
        }
      ],
      troubleShooting: [
        {
          title: "DOM 전체를 LLM에 넘길 때의 비용·지연·정확도 문제",
          problem: "처음에는 페이지 DOM 전체를 LLM에 넘겼더니 토큰이 너무 많아 응답이 느리고 호출 비용이 커졌으며, 큰 페이지에서는 입력 한도를 넘기도 했습니다. 레이아웃 태그·스크립트·숨김 요소가 섞여 엉뚱한 요소를 고르는 경우도 생겼습니다.",
          cause: "Guider가 하는 일은 \"어디를 눌러야 하는지\" 가리키는 것이라, LLM에 필요한 정보는 페이지 전체가 아니라 클릭할 수 있는 요소뿐이었습니다.",
          solution: "화면에 보이는 클릭 요소(a·button·input·role·onclick 등)만 추출하고 래퍼 요소는 제외했습니다. 요소마다 data-guider-id와 의미 있는 이름(aria-label → 텍스트 → placeholder 순)만 남긴 경량 목록으로 압축해 전달했습니다.",
          result: "요소 1,015개짜리 페이지가 클릭 후보 56개로 줄어(약 94% 감소) 토큰 사용량·응답 시간·호출 비용이 크게 줄었고, 후보가 명확해져 매칭 정확도도 안정됐습니다."
        }
      ],
      demoVideos: [
        "videos/guider_demo_1.mp4",
        "videos/guider_demo_2.mp4"
      ],
      outcome: "사용성 테스트 결과를 토대로 B2C · B2B · B2G · Data B2B 4가지 확장 비즈니스 모델을 제안했고, 아래와 같이 수상·논문·특허로 이어졌습니다."
    },
    detail:
      "Guider는 사용자가 입력한 자연어 질문을 페이지 DOM과 매칭해, 다음에 클릭할 요소를 화살표로 안내해주는 Zero-Config AI 웹 내비게이터입니다.",
  },
  {
    id: 14,
    title: "RE:FACTORY",
    subtitle: "코드의 구조와 품질을 한눈에 보는 코드 가시화·품질 측정 플랫폼",
    description:
      "소스코드의 AST를 추출해 인터랙티브 그래프로 시각화하고 LLM 기반 의미 분석으로 코드 품질 평가와 리팩토링 인사이트를 제공하는 코드 분석 플랫폼",
    tech: ["React", "TS", "NestJS", "MySQL", "Docker", "AWS"],
    image: "images/project/main/refactory.png",
    logo: "images/project/logo/refactory.png",
    tagline: "코드 구조·품질 시각화",
    hasPaper: true,
    hasAward: true,
    hasCertificate: true,
    hasPatent: false,
    achievements: { award: 3, paper: 1 },
    status: null,
    hasDetailModal: true,
    detailData: {
      highlight: "AI가 생성한 코드가 빠르게 늘면서, 작성보다 검토와 이해의 부담이 커지고 있다. RE:FACTORY는 소스코드를 디렉터리·파일·클래스·함수 4계층 그래프로 그리고 품질 지표와 코드 스멜을 함께 보여 주어, 코드의 구조와 품질을 한 흐름에서 탐색할 수 있게 하는 코드 가시화·품질 측정 플랫폼이다.",
      techCategories: [
        {
          category: "Frontend",
          icon: "fab fa-react",
          items: ["React 19", "TypeScript", "Vite", "React Flow", "Dagre", "Recharts", "Monaco Editor"]
        },
        {
          category: "Backend / Database",
          icon: "fas fa-server",
          items: ["NestJS 11", "TypeORM", "MySQL 8", "JWT", "GitHub·Google OAuth"]
        },
        {
          category: "Code Analysis",
          icon: "fas fa-code-branch",
          items: ["Tree-sitter", "PyExamine", "Radon", "Semgrep", "OSV-Scanner"]
        },
        {
          category: "AI",
          icon: "fas fa-brain",
          items: ["NVIDIA NIM", "LiteLLM", "mini-swe-agent", "MCP"]
        },
        {
          category: "Infrastructure / Test",
          icon: "fab fa-docker",
          items: ["Docker", "Jenkins", "KVM", "Cloudflare Tunnel", "nginx", "Playwright", "Jest"]
        }
      ],
      overview: [
        "RE:FACTORY(내부 프로젝트명 CodeVi)는 2026년 1월에 시작해 실제 서비스로 운영 중인 팀 프로젝트입니다. \"AI가 생성한 코드는 가시화가 필요하다\"는 문제의식에서 출발해, 코드 구조와 품질 정보를 함께 탐색하는 환경을 만드는 데 집중했습니다.",
        "코드를 붙여 넣는 빠른 측정과 ZIP 업로드 측정은 로그인 없이 사용할 수 있고, GitHub 저장소를 연결하는 프로젝트 측정은 결과를 커밋 단위로 저장합니다. 품질 지표와 코드 스멜 분석은 현재 Python 프로젝트를 지원합니다.",
        "프로젝트 워크스페이스에서는 품질 지표와 스멜, 보안 탐지, 요구사항 진척, ERD·UML 설계도, AI 테스트 생성과 코딩 보조를 프로젝트 단위로 확인할 수 있습니다."
      ],
      team: {
        period: "2026.01 – 2026.12 (운영 중)",
        members: "총 5명 (PM · FE · BE · 분석엔진 · 디자인)",
        position: "AI 엔지니어 · 백엔드",
        contribution: "30%",
        tasks: [
          "LLM 기반 요구사항-코드 분석 (요구사항-코드 관계 그래프, 구현 점수 산식, AI 코멘트 연동)",
          "Tree-sitter 기반 파서 서비스 개발과 LLM 입력용 4계층 구조 추출",
          "GitHub·Google OAuth + JWT 인증, GitHub 토큰 AES-256-GCM 암호화 저장"
        ]
      },
      metrics: [
        { value: "운영 중", label: "실서비스 배포", note: "platform.refactory.store" },
        { value: "0.098초", label: "97파일 · 24,501줄 파싱", note: "정기 실행 112회 평균" },
        { value: "606.8 → 50.0ms", label: "구조 조회 시간", note: "약 12분의 1" },
        { value: "25.6배 → 4계층", label: "구문 트리 압축", note: "소스 960KB → CST 24.6MB" },
        { value: "15.1% → 0%", label: "분석 누락 코드", note: "3,712줄 복구" }
      ],
      problemFlow: [
        {
          label: "발견",
          text: "LLM이 생성한 코드가 늘면서, 개발자가 직접 쓰지 않은 코드의 구조와 품질을 파악하기 어려워지고 검토 부담이 커진다는 문제에서 출발했습니다."
        },
        {
          label: "기존 방식의 한계",
          text: "정적 분석 도구는 지표와 이슈를 목록·수치로 보여 주는 경우가 많아 문제가 어느 구조에 몰려 있는지 따라가기 어렵습니다. 파서가 만드는 구문 트리(CST)는 너무 세밀해서 사람이 탐색하거나 LLM에 넣는 단위로 그대로 쓸 수 없었습니다."
        },
        {
          label: "바꾼 것",
          text: "코드를 디렉터리·파일·클래스·함수 4계층으로 줄이고, 그 위에 품질 지표·코드 스멜·LLM 분석 결과를 겹쳐 구조·품질·요구사항을 한 화면 흐름에서 탐색하게 했습니다."
        },
        {
          label: "한계와 다음 단계",
          text: "현재 구현 점수 산식은 이름 토큰이 겹치는 정도만 보는 어휘 유사도라 의미적인 구현 여부는 판단하지 못합니다. 임베딩 기반 의미 유사도로 개선할 방향을 정리했습니다."
        }
      ],
      techDecisions: [
        {
          tech: "Tree-sitter",
          reason: "Python·Java·TS·JS·C·C++를 하나의 방식으로 파싱할 수 있어, ZIP이나 소스를 받아 구문 트리를 JSON으로 돌려주는 Node.js 파서 서비스의 기반으로 삼았습니다."
        },
        {
          tech: "4계층 구조 압축",
          reason: "익명 토큰까지 담은 전체 CST는 소스 960KB가 24.6MB(25.6배)로 불어납니다. 디렉터리·파일·클래스·함수만 남겨 사람이 탐색하고 LLM에 넘길 수 있는 크기로 줄이고, 빠른 측정·ZIP 업로드·GitHub 측정 세 경로가 같은 구조를 쓰도록 연결했습니다."
        },
        {
          tech: "MySQL 계층별 테이블",
          reason: "구조 전체를 JSON 하나로 읽으면 평균 606.8ms가 걸려, 계층별 관계형 테이블로 나눠 저장해 필요한 부분만 읽도록 바꿨고 50.0ms로 줄였습니다."
        },
        {
          tech: "OAuth + JWT · AES-256-GCM",
          reason: "GitHub 저장소를 연결해야 하므로 GitHub·Google OAuth로 로그인하고, 저장하는 GitHub 사용자 토큰은 AES-256-GCM으로 암호화해 유출 시 피해를 줄였습니다."
        },
        {
          tech: "Jenkins · 격리 워커 VM",
          reason: "새 커밋마다 분석을 자동으로 돌리면서, 실행 이미지와 분석기 버전을 고정해 어떤 환경에서 나온 결과인지 추적할 수 있게 했습니다."
        }
      ],
      details: [
        {
          title: "4계층 구조 시각화",
          icon: "fas fa-sitemap",
          content: "Tree-sitter로 추출한 구문 트리를 디렉터리·파일·클래스·함수 4계층으로 정리해 인터랙티브 그래프로 보여 줍니다. 많은 노드가 한 줄로 늘어지지 않도록 감싸기 트리 레이아웃을 적용했고, 처음에는 80개 이하의 노드만 펼친 뒤 필요한 부분을 열어 보거나 검색으로 바로 이동할 수 있습니다."
        },
        {
          title: "빠른 측정 · ZIP 업로드 측정",
          icon: "fas fa-bolt",
          content: "빠른 측정은 붙여 넣은 코드의 포함 관계와 함수 호출, 클래스 필드의 읽기·쓰기 관계를 그래프로 표현합니다. ZIP 업로드 측정은 구조 추출과 품질 분석을 함께 수행하며, 서버 DB에 저장하지 않는 1회성 분석으로 제공합니다."
        },
        {
          title: "품질 지표와 코드 스멜 분석",
          icon: "fas fa-chart-column",
          content: "PyExamine을 바탕으로 재작성한 분석기가 49개 탐지기로 코드·구조·아키텍처 스멜을 찾고, 결합도(CBO)·복잡도(WMC)·응집도(LCOM) 등 클래스 지표 7종을 계산합니다. 코드 품질 점수는 파일별 유지보수성 지수(MI)를 코드 줄 수로 가중 평균하며, 백엔드가 값을 다시 계산해 검증합니다. 측정하지 못한 값은 0으로 채우지 않고 미측정으로 구분합니다."
        },
        {
          title: "스멜과 구조의 연결",
          icon: "fas fa-location-crosshairs",
          content: "ZIP 측정에서는 스멜을 이름이 아닌 파일과 줄 범위를 기준으로 가장 안쪽의 클래스·함수에 배치하고, 여러 위치에 걸친 스멜은 관련 노드마다 표시합니다. 프로젝트 측정에서는 탐지 목록에서 해당 코드의 구조 화면으로 바로 이동할 수 있습니다."
        },
        {
          title: "커밋 단위 자동 분석",
          icon: "fas fa-code-commit",
          content: "연결된 GitHub 저장소에 새 커밋이 생기면 Jenkins가 격리된 워커 VM에 분석을 맡기고, Tree-sitter·PyExamine·Semgrep·OSV-Scanner 네 엔진의 결과를 커밋에 묶어 저장합니다. 실행 이미지와 분석기 버전을 고정해 어떤 환경에서 나온 결과인지 추적할 수 있도록 했습니다."
        },
        {
          title: "AI 보조 기능",
          icon: "fas fa-robot",
          content: "선택한 노드의 문제점과 개선 방향을 설명하는 AI 코멘트, 리팩토링 제안, 테스트 자동 생성, 코딩 보조를 제공합니다. AI가 만든 테스트는 구문 검사를 거쳐 후보로 올라가고 사람이 채택한 뒤 실행하며, 코드 변경 역시 바로 반영하지 않고 제안으로 제공합니다."
        },
        {
          title: "요구사항 · 설계 · 보안",
          icon: "fas fa-list-check",
          content: "요구사항의 변경 이력과 진척을 관리하고 관련 코드와의 관계를 그래프로 보여 줍니다. 저장소 원본에서 ERD·UML을 자동 생성하며, 코드 보안과 의존성 취약점 탐지 결과를 CWE·패키지별로 묶어 제공합니다."
        }
      ],
      troubleShooting: [
        {
          title: "큰 파일이 분석에서 조용히 빠지는 문제",
          problem: "기준 저장소 stable-baselines3(SB3) 97파일 중 4파일이 오류 없이 파싱 시간 0으로 기록됐습니다. 전체 코드의 15.1%(3,712줄)가 구조와 LLM 입력 모두에서 빠져 있었습니다.",
          cause: "결과 수치가 이상하다는 점에서 출발해 추적한 결과, node-tree-sitter 0.21의 기본 버퍼가 32×1024라 32,768자 이상인 문자열은 파싱하지 않고 거부한다는 점을 확인했습니다.",
          solution: "파일 크기에 맞춰 bufferSize를 지정해 큰 파일도 파싱되도록 수정했습니다.",
          result: "97파일 전체가 분석에 들어오게 됐고, 같은 과정에서 벤치마크 노드 수가 약 3배 부풀려져 있던 문제(506,637 → 실제 169,071)도 찾아 논문 인용 수치를 바로잡았습니다."
        }
      ],
      demoVideos: [
        "videos/refactory_demo_1.mp4"
      ],
      outcome: "구조를 계층별 관계형 테이블로 나눠 저장해, 전체 JSON을 한 번에 읽을 때 평균 606.8ms이던 조회 시간을 50.0ms로 약 12분의 1로 줄였습니다(stable-baselines3 스냅샷 기준 벤치마크). 구조 탐색부터 품질 측정, 커밋별 자동 분석, AI 보조까지 이어지는 플랫폼을 실제 서비스로 운영하고 있으며, RE:FACTORY 프로젝트로 수상 3회와 논문 1편의 성과를 거두었습니다."
    },
    detail:
      "RE:FACTORY는 AST 기반 코드 구조 시각화와 LLM 의미 분석을 결합해 코드 품질을 평가하고 리팩토링 방향을 제안하는 코드 분석 플랫폼입니다.",
  },
  {
    id: 2,
    title: "N.O.D.E",
    subtitle: "Network Of Developer Evolution",
    description:
      "4명의 동기들이 함께 기획·디자인·개발 전 과정을 직접 수행한 팀 포트폴리오 웹사이트 프로젝트",
    tech: ["HTML", "CSS", "JS", "PHP", "AWS"],
    image: "images/project/main/node.png",
    hasPaper: false,
    hasAward: true,
    hasCertificate: true,
    hasPatent: false,
    achievements: { award: 1 },
    status: null,
    siteUrl: "http://nodefolio.co.kr/",
    hasDetailModal: true,
    detailData: {
      highlight: "대학교 자기주도학습 개발 동아리에서 실제 웹 개발, 협업, 배포를 경험하며 만든 팀 포트폴리오 웹사이트 프로젝트",
      techCategories: [
        {
          category: "Frontend",
          icon: "fab fa-react",
          items: ["React", "HTML", "CSS", "JavaScript"]
        },
        {
          category: "Backend",
          icon: "fab fa-php",
          items: ["PHP"]
        },
        {
          category: "Deployment",
          icon: "fab fa-aws",
          items: ["AWS"]
        }
      ],
      overview: [
        "N.O.D.E는 대학교 자기주도학습 동아리에서 실전 웹 개발 경험을 쌓기 위해 진행한 팀 기반 웹 포트폴리오 프로젝트입니다.",
        "단순한 정적 페이지를 넘어, 실제 개발 워크플로우를 반영한 완전한 구조의 배포 가능한 웹 서비스를 구축하는 것이 목표였습니다."
      ],
      details: [
        {
          title: "개발 범위",
          icon: "fas fa-project-diagram",
          content: "기획, UI/UX 디자인, 프론트엔드 및 백엔드 구현, 데이터베이스 연동, 배포, 최적화까지 웹 개발의 전체 라이프사이클을 다루었습니다."
        },
        {
          title: "Frontend 구현",
          icon: "fab fa-react",
          content: "React를 활용한 컴포넌트 기반 아키텍처로 개발하여, 네비게이션 바, 프로젝트 카드, 반응형 레이아웃 등 재사용 가능한 UI 컴포넌트를 구현했습니다. SPA(Single Page Application) 방식의 라우팅으로 페이지 전체 리로드 없이 부드러운 페이지 전환을 구현했습니다."
        },
        {
          title: "반응형 디자인",
          icon: "fas fa-mobile-alt",
          content: "데스크톱, 태블릿, 모바일 기기에서 원활하게 작동하도록 반응형 웹 디자인에 특별히 신경을 썼습니다."
        },
        {
          title: "Backend 구현",
          icon: "fab fa-node-js",
          content: "Node.js와 Express를 사용해 RESTful API를 구축하고, JWT를 활용한 인증을 구현했습니다. MySQL 또는 MongoDB로 데이터를 저장·관리하며, Prisma나 Mongoose 같은 ORM 도구를 사용해 유지보수성과 확장성을 높였습니다."
        },
        {
          title: "배포 및 최적화",
          icon: "fas fa-rocket",
          content: "Netlify, Vercel, Firebase 등의 플랫폼을 활용해 배포하고, Google Lighthouse를 통해 성능 최적화를 진행했습니다. 여러 차례의 사용자 테스트와 피드백을 통해 UI 디테일, 접근성, 성능을 지속적으로 개선했습니다."
        }
      ],
      outcome: "이 프로젝트를 통해 실제 배포 환경 경험, GitHub을 활용한 팀 협업, 프로덕션 환경에서의 실전 문제 해결 능력을 쌓을 수 있었습니다."
    },
    detail:
      "N.O.D.E는 팀 단위 협업을 통해 완성한 포트폴리오 사이트로, 기획부터 배포까지 전 과정을 경험한 프로젝트입니다.",
  },
  {
    id: 3,
    title: "무색무광",
    subtitle: "無色無光",
    description:
      "신분증과 화이트보드의 빛 반사를 제거해 문자·이미지 인식률을 향상시키는 영상 처리 기반 프로젝트",
    tech: ["Python", "OpenCV", "PaddleOCR", "FastAPI", "React"],
    image: "images/project/main/opencv.png",
    hasPaper: false,
    hasAward: true,
    hasCertificate: true,
    hasPatent: false,
    achievements: { award: 1 },
    status: null,
    hasDetailModal: true,
    detailData: {
      highlight: "OpenCV 멀티프레임 합성을 활용해 문서의 빛 반사(Glare)를 제거하고, PaddleOCR 튜닝을 통해 텍스트 인식률을 극대화한 웹 기반 문서 스캔 솔루션",
      overview: [
        "유광 용지, 신분증, 화이트보드 촬영 시 발생하는 조명 반사(Glare)로 인한 OCR 인식 저하 문제를 해결하기 위한 지능형 문서 스캔 웹 솔루션",
        "단일 프레임 보정의 한계를 극복하기 위해 멀티프레임(Multi-frame) 합성 기반 이미지 처리 파이프라인을 설계"
      ],
      role: {
        title: "Full Stack Developer & AI Engineer",
        description: "이미지 처리 파이프라인 설계부터 OCR 튜닝, 웹 서비스 연동까지 전반 담당"
      },
      techImplementation: [
        {
          title: "Computer Vision Pipeline",
          icon: "fas fa-eye",
          items: [
            "OpenCV 기반 멀티프레임 합성 처리",
            "반사광 영역 자동 마스킹 및 복원(Inpainting)",
            "문서 영역 검출 후 정투영(Perspective Warp) 처리"
          ]
        },
        {
          title: "OCR 최적화",
          icon: "fas fa-font",
          items: [
            "PaddleOCR(Server) 도입",
            "한글/영문 혼용 문서 기준 Detection / Recognition 파라미터 튜닝",
            "저해상도 이미지 인식률 개선"
          ]
        },
        {
          title: "Web Service",
          icon: "fas fa-globe",
          items: [
            "FastAPI 기반 비동기 이미지 처리 API",
            "React Drag & Drop UI",
            "처리 전 / 후 이미지 비교 UX 제공"
          ]
        }
      ],
      troubleShooting: [
        {
          title: "반사광으로 인한 OCR 실패",
          problem: "단일 이미지로는 복원이 불가능한 반사 영역 발생",
          solution: "다중 프레임에서 반사 없는 픽셀을 선택적으로 합성",
          result: "반사광 제거 성공률 대폭 향상, OCR 실패율 현저히 감소"
        },
        {
          title: "모바일 OCR 모델 정확도 한계",
          problem: "경량 모델 사용 시 한글·손글씨 인식 품질 저하",
          solution: "Server OCR 모델로 전환, FastAPI 비동기 처리로 성능 병목 최소화",
          result: "실제 서비스 가능한 인식 정확도 확보"
        }
      ]
    },
    detail:
      "무색무광은 영상 처리 기술을 활용하여 빛 반사를 제거하고 인식률을 향상시키는 프로젝트입니다.",
  },
  {
    id: 4,
    title: "careEYE",
    description:
      "노인의 움직임을 실시간 모니터링해 낙상을 빠르게 감지하고 알림으로 알려주는 웹 애플리케이션",
    tech: ["Spring Boot", "React", "Python"],
    image: "images/project/main/careeye.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: null,
    detail:
      "careEYE는 실시간 행동 감지를 통해 낙상 위험을 감지하고 보호자에게 알림을 제공하는 실버 케어 서비스입니다.",
  },
  {
    id: 5,
    title: "홍천 가뭄 멈춰!!",
    description:
      "데이터사이언스 수업에서 홍천 기상 데이터를 기반으로 한 달 뒤 홍천 지역의 가뭄 가능성을 예측해 제공하는 웹 서비스",
    tech: ["R"],
    image: "images/project/main/datascience.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: null,
    detail:
      "홍천 가뭄 예측 프로젝트는 기상 데이터 분석을 통해 가뭄 가능성을 예측하는 서비스입니다.",
  },
  {
    id: 7,
    title: "개인 포트폴리오 사이트 제작",
    description:
      "프로젝트와 경력을 정리한 반응형 웹 포트폴리오로, 직관적인 UI를 적용하고 직접 구매한 개인 도메인과 연결했습니다.",
    tech: ["HTML", "CSS", "JS", "JSON"],
    image: "images/project/main/portfolio.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: "진행중",
    siteUrl: "https://parksungho.com/",
    detail:
      "개인 포트폴리오 사이트는 프로젝트와 경력을 정리한 반응형 웹 포트폴리오입니다.",
  },
  {
    id: 8,
    title: "MusikOnsemiro",
    description:
      "성악을 사랑하는 사람들이 모여 동호회를 소개하고 활동을 홍보하기 위해 제작한 성악 동호회 홍보 웹사이트 제작",
    tech: ["HTML", "CSS", "JS", "PHP", "WordPress"],
    image: "images/project/main/musikonsemiro.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: ["외주", "진행중"],
    siteUrl: "https://musikonsemiro.com/",
    detail: "MusikOnsemiro는 성악 동호회를 위한 홍보 웹사이트입니다.",
  },
  {
    id: 11,
    title: "홍익대학교 소프트웨어융합학과 공식 홈페이지 개발·유지보수",
    description:
      "학과 소개, 교육과정, 공지사항 등을 통합 관리할 수 있는 공식 홈페이지를 구축하고, 콘텐츠 업데이트·기능 개선·서버 운영까지 전 주기를 담당한 학과 웹사이트 운영 프로젝트",
    tech: ["HTML", "CSS", "JS", "PHP"],
    image: "images/project/main/hongik_sw.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: ["외주", "진행중"],
    siteUrl: "https://software.hongik.ac.kr/home/",
    detail: "홍익대학교 소프트웨어융합학과 공식 홈페이지 개발 및 유지보수 프로젝트입니다.",
  },
  {
    id: 12,
    title: "메타버스 아카데미 교육 플랫폼 홈페이지 개발·운영",
    description:
      "교육 과정 소개, 수강 신청, 공지사항 기능을 중심으로 한 메타버스 아카데미 홈페이지를 제작하고, 디자인 개편·기능 추가·유지보수를 통해 안정적인 서비스 제공을 수행한 웹 운영 프로젝트",
    tech: ["HTML", "CSS", "JS", "PHP"],
    image: "images/project/main/metaverse.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: ["외주", "진행중"],
    siteUrl: "https://metaverse.hongik.ac.kr/",
    detail: "메타버스 아카데미 교육 플랫폼 홈페이지 개발 및 운영 프로젝트입니다.",
  },
  {
    id: 9,
    title: "서울대학교 이차전지연구소 플러그인 개발",
    description:
      "서울대학교 이차전지연구소를 위한 맞춤형 워드프레스 플러그인 개발 프로젝트",
    tech: ["JS", "PHP", "WordPress"],
    image: "images/project/main/seoul.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: ["외주", "진행중"],
    detail:
      "서울대학교 이차전지연구소를 위한 맞춤형 플러그인 개발 프로젝트입니다.",
  },
  {
    id: 10,
    title: "(주)D-1 플러그인 개발",
    description:
      "d-1 회사의 회원관리 DB를 구축·보완하고, 자료 공유와 관리를 위한 자료실 기능을 함께 구현한 웹 서비스",
    tech: ["JS", "PHP", "WordPress"],
    image: "images/project/main/d1.png",
    hasPaper: false,
    hasAward: false,
    hasCertificate: false,
    hasPatent: false,
    status: ["외주", "진행중"],
    detail: "(주)D-1을 위한 회원관리 및 자료실 플러그인 개발 프로젝트입니다.",
  },
];

/* 프로젝트별 수상·논문·특허·수료증 자료 (버튼 모달과 상세 모달이 함께 사용) */
const projectAssets = {
  // IEUM
  1: {
    award: [
      { src: "images/project/award/ieum_award_1.png", title: "2025 ICT 추계학술대회", prize: "우수논문상" },
      { src: "images/project/award/ieum_award_2.png", title: "2025 KSII 추계학술대회", prize: "우수논문상" },
      { src: "images/project/award/ieum_award_3.png", title: "2025 디지털 바이오헬스 종합설계 경진대회", prize: "심사위원상" },
      { src: "images/project/award/ieum_award_4.png", title: "2025 자기주도학습동아리", prize: "우수동아리상 - 총장상" },
    ],
    certificate: [
      "images/project/listen/ieum_listen_1.png",
      "images/project/listen/ieum_listen_2.png",
      "images/project/listen/ieum_listen_3.png",
      "images/project/listen/ieum_listen_4.png",
    ],
    paper: [
      {
        title: "디지털 시대의 사용자 경험(UX) 개선을 위한 스큐어모피즘 기반 QSCC-II 웹 애플리케이션 연구",
        file: "pdfs/ieum_paper_1.pdf",
        thumb: "images/project/paper/ieum_paper_1.jpg",
        isFirstAuthor: false,
        award: "우수논문상",
      },
      {
        title: "스트레스 기반 생체 전류 리듬 균형화 메커니즘",
        file: "pdfs/ieum_paper_2.pdf",
        thumb: "images/project/paper/ieum_paper_2.jpg",
        isFirstAuthor: true,
        award: "우수논문상",
      },
    ],
  },
  // Guider
  13: {
    award: [
      { src: "images/project/award/guider_award_1.png", title: "2026 DevOps 전문가 양성과정 프로젝트", prize: "최우수상" },
      { src: "images/project/award/guider_award_2.png", title: "2026 세종시 데이터·AI 활용 경진대회", prize: "최우수상" },
      { src: "images/project/award/guider_award_3.png", title: "홍익대학교 총장상", prize: "표창장" },
      { src: "images/project/award/guider_award_4.png", title: "2026 세종 AX 해커톤", prize: "최우수상" },
      { src: "images/project/award/guider_award_5.png", title: "23회 교내창업경진대회", prize: "대상" },
      { src: "images/project/award/guider_award_6.png", title: "23회 소프트웨어융합학과 학술제(졸업작품)", prize: "대상" },
      { src: "images/project/award/guider_award_7.png", title: "2026 IAAI 국내 학술대회", prize: "우수논문상" },
    ],
    certificate: [
      "images/project/listen/guider_listen_1.png",
    ],
    paper: [
      {
        title: "An LLM-based Web Navigator (Guider) for Effective Information Search on Complex Websites",
        file: "pdfs/guider_paper_1.pdf",
        thumb: "images/project/paper/guider_paper_1.jpg",
        isFirstAuthor: true,
        isEnglish: true,
        venue: "KSII - 한국인터넷정보학회 - 국제 논문지",
      },
      {
        title: "DOM 정보를 활용한 LLM 기반 테스트 케이스 품질 향상 프레임워크: DOM Filter",
        file: "pdfs/guider_paper_2.pdf",
        thumb: "images/project/paper/guider_paper_2.jpg",
        award: "우수논문상",
      },
    ],
    patent: [
      {
        title: "인공지능 언어모델 기반 시각적 웹 내비게이션 안내 방법, 시스템 및 이를 실행시키기 위한 컴퓨터 프로그램이 저장된 컴퓨터 판독 가능한 기록매체",
        applicationNumber: "10-2026-0214627",
        status: "출원",
      },
    ],
  },
  // RE:FACTORY
  14: {
    award: [
      { src: "images/project/award/refactory_award_1.png", title: "2026 스마트해운물류×ICT 멘토링 프로젝트 멘토링데이", prize: "우수상" },
      { src: "images/project/award/refactory_award_2.png", title: "2026 메타버스 융합 SW 아카데미 프로젝트 발표회", prize: "최우수상" },
      { src: "images/project/award/refactory_award_3.png", title: "2026 자기주도학습동아리", prize: "우수동아리상 - 총장상" },
    ],
    certificate: [
      "images/project/listen/refactory_listen_1.png",
      "images/project/listen/refactory_listen_2.png",
      "images/project/listen/refactory_listen_3.png",
    ],
    paper: [
      {
        title: "대형 언어 모델들(LLM)과 인간 코드의 품질 비교 분석",
        file: "pdfs/refactory_paper_1.pdf",
        thumb: "images/project/paper/refactory_paper_1.jpg",
        isFirstAuthor: true,
        venue: "ASK-한국정보처리학회",
      },
    ],
  },
  // N.O.D.E
  2: {
    award: [
      { src: "images/project/award/node_award_1.png", title: "2025 자기주도학습동아리", prize: "우수동아리상 - 총장상" },
    ],
    certificate: [
      "images/project/listen/node_listen_1.png",
    ],
  },
  // 무색무광
  3: {
    award: [
      { src: "images/project/award/opencv_award_1.png", title: "2025 OpenCV Zoo 기반의 머신러닝·딥러닝 영상분석 실무 프로젝트", prize: "최우수상 (2등)" },
    ],
    certificate: [
      "images/project/listen/opencv_listen_1.png",
    ],
  },
};

const track = document.querySelector(".projects-track");
const indicator = document.querySelector(".projects-indicator");
const prevBtn = document.querySelector(".projects-nav.prev");
const nextBtn = document.querySelector(".projects-nav.next");

let currentPage = 0;
const cardsPerPage = 3;
const totalPages = Math.ceil(projectsData.length / cardsPerPage);

/* 모바일 슬라이더 상태 */
let isMobileMode = false;
let mobileCurrentIndex = 0;
let mobileContainer = null;
let mobileIndicator = null;
const MOBILE_BREAKPOINT = 768;

/** 프로젝트 성과(수상/논문/특허) 목록 반환 — 개수가 0이거나 없으면 생략 */
function getAchievementItems(project) {
  const a = project.achievements;
  if (!a) return [];

  return [
    { key: "award", icon: "fas fa-trophy", label: "수상", unit: "회" },
    { key: "paper", icon: "fas fa-file-alt", label: "논문", unit: "편" },
    { key: "patent", icon: "fas fa-lightbulb", label: "특허", unit: "건" },
  ]
    .map((item) => ({ ...item, count: a[item.key] }))
    .filter((item) => item.count > 0);
}

/** 프로젝트 성과 개수 배지 HTML 생성 */
function renderAchievementBadges(project) {
  const items = getAchievementItems(project)
    .map(
      (item) =>
        `<span class="achievement-badge achievement-${item.key}"><i class="${item.icon}"></i>${item.label} ${item.count}${item.unit}</span>`,
    )
    .join("");

  return items ? `<div class="project-achievements">${items}</div>` : "";
}

/* 카드 렌더링 */
function renderProjects() {
  track.innerHTML = "";

  for (let i = 0; i < totalPages; i++) {
    const page = document.createElement("div");
    page.className = "project-page";

    projectsData
      .slice(i * cardsPerPage, (i + 1) * cardsPerPage)
      .forEach((project) => {
        let statusBadges = "";
        if (project.status) {
          if (Array.isArray(project.status)) {
            statusBadges = project.status
              .map(
                (status, index) =>
                  `<div class="project-status ${status === "외주" ? "status-outsource" : "status-progress"}" style="top: ${12 + index * 36}px;">${status}</div>`,
              )
              .join("");
          } else {
            statusBadges = `<div class="project-status ${project.status === "외주" ? "status-outsource" : "status-progress"}">${project.status}</div>`;
          }
        }

        page.innerHTML += `
          <div class="project-card" data-id="${project.id}">
            <div class="project-image-wrapper">
              <img src="${project.image}" alt="${project.title}">
              ${statusBadges}
              ${renderAchievementBadges(project)}
            </div>
            <div class="project-body">
              <h3>${project.title}</h3>
              <p>${project.description}</p>
              <div class="project-tags">
                ${project.tech.map((t) => `<span>${t}</span>`).join("")}
              </div>
              <div class="project-actions">
                ${
                  project.hasAward
                    ? `
                  <button class="btn-action btn-award" data-project-id="${project.id}" data-action="award">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="8" r="6"/>
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                    </svg>
                    <span>상장보기</span>
                  </button>
                `
                    : ""
                }
                ${
                  project.hasPaper
                    ? `
                  <button class="btn-action btn-paper" data-project-id="${project.id}" data-action="paper">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    <span>논문보기</span>
                  </button>
                `
                    : ""
                }
                ${
                  project.hasCertificate
                    ? `
                  <button class="btn-action btn-certificate" data-project-id="${project.id}" data-action="certificate">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                    <span>수료증보기</span>
                  </button>
                `
                    : ""
                }
                ${
                  project.hasPatent
                    ? `
                  <button class="btn-action btn-patent" data-project-id="${project.id}" data-action="patent">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    <span>특허보기</span>
                  </button>
                `
                    : ""
                }
                ${
                  project.siteUrl
                    ? `
                  <a class="btn-action btn-site" href="${project.siteUrl}" target="_blank" rel="noopener noreferrer" data-project-id="${project.id}" data-action="site">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="2" y1="12" x2="22" y2="12"/>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    </svg>
                    <span>사이트보기</span>
                  </a>
                `
                    : ""
                }
              </div>
            </div>
          </div>
        `;
      });

    track.appendChild(page);
  }

  updateUI();
}

/* UI 업데이트 (데스크톱) */
function updateUI() {
  if (isMobileMode) {
    updateMobileUI();
    return;
  }

  track.style.transform = `translateX(-${currentPage * 100}%)`;
  indicator.textContent = `${currentPage + 1} / ${totalPages}`;

  prevBtn.classList.toggle("hidden", currentPage === 0);
  nextBtn.classList.toggle("hidden", currentPage === totalPages - 1);
}

/* 모바일 UI 업데이트 */
function updateMobileUI() {
  if (!mobileContainer) return;

  mobileContainer.style.transform = `translateX(-${mobileCurrentIndex * 100}%)`;

  if (mobileIndicator) {
    mobileIndicator.innerHTML = `<span class="current">${mobileCurrentIndex + 1}</span> / ${projectsData.length}`;
  }

  prevBtn.classList.toggle("hidden", mobileCurrentIndex === 0);
  nextBtn.classList.toggle("hidden", mobileCurrentIndex === projectsData.length - 1);
}

/* 모바일 모드 렌더링 */
function renderMobileProjects() {
  track.innerHTML = "";
  track.classList.add("mobile-mode");

  mobileContainer = document.createElement("div");
  mobileContainer.className = "mobile-cards-container";

  projectsData.forEach((project) => {
    let statusBadges = "";
    if (project.status) {
      if (Array.isArray(project.status)) {
        statusBadges = project.status
          .map(
            (status, index) =>
              `<div class="project-status ${status === "외주" ? "status-outsource" : "status-progress"}" style="top: ${12 + index * 36}px;">${status}</div>`,
          )
          .join("");
      } else {
        statusBadges = `<div class="project-status ${project.status === "외주" ? "status-outsource" : "status-progress"}">${project.status}</div>`;
      }
    }

    const cardHTML = `
      <div class="project-card" data-id="${project.id}">
        <div class="project-image-wrapper">
          <img src="${project.image}" alt="${project.title}">
          ${statusBadges}
          ${renderAchievementBadges(project)}
        </div>
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tech.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="project-actions">
            ${
              project.hasAward
                ? `
              <button class="btn-action btn-award" data-project-id="${project.id}" data-action="award">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="8" r="6"/>
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
                <span>상장보기</span>
              </button>
            `
                : ""
            }
            ${
              project.hasPaper
                ? `
              <button class="btn-action btn-paper" data-project-id="${project.id}" data-action="paper">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                <span>논문보기</span>
              </button>
            `
                : ""
            }
            ${
              project.hasCertificate
                ? `
              <button class="btn-action btn-certificate" data-project-id="${project.id}" data-action="certificate">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <span>수료증보기</span>
              </button>
            `
                : ""
            }
            ${
              project.hasPatent
                ? `
              <button class="btn-action btn-patent" data-project-id="${project.id}" data-action="patent">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span>특허보기</span>
              </button>
            `
                : ""
            }
            ${
              project.siteUrl
                ? `
              <a class="btn-action btn-site" href="${project.siteUrl}" target="_blank" rel="noopener noreferrer" data-project-id="${project.id}" data-action="site">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <span>사이트보기</span>
              </a>
            `
                : ""
            }
          </div>
        </div>
      </div>
    `;

    mobileContainer.innerHTML += cardHTML;
  });

  track.appendChild(mobileContainer);

  // 모바일 인디케이터 생성
  createMobileIndicator();

  updateMobileUI();
}

/* 모바일 인디케이터 생성 */
function createMobileIndicator() {
  // 기존 인디케이터 숨기기
  if (indicator) {
    indicator.style.display = "none";
  }

  // 모바일 인디케이터가 없으면 생성
  mobileIndicator = document.querySelector(".mobile-indicator");
  if (!mobileIndicator) {
    mobileIndicator = document.createElement("div");
    mobileIndicator.className = "mobile-indicator";
    const projectsSection = document.querySelector(".projects-section");
    const projectsWrapper = document.querySelector(".projects-wrapper");
    if (projectsSection && projectsWrapper) {
      projectsWrapper.insertAdjacentElement("afterend", mobileIndicator);
    }
  }
  mobileIndicator.style.display = "block";
}

/* 데스크톱 모드로 복원 */
function restoreDesktopMode() {
  track.classList.remove("mobile-mode");

  // 모바일 인디케이터 숨기기
  if (mobileIndicator) {
    mobileIndicator.style.display = "none";
  }

  // 데스크톱 인디케이터 표시
  if (indicator) {
    indicator.style.display = "block";
  }

  mobileContainer = null;
  renderProjects();
}

/* 모드 체크 및 전환 */
function checkAndSwitchMode() {
  const wasMobile = isMobileMode;
  isMobileMode = window.innerWidth <= MOBILE_BREAKPOINT;

  if (isMobileMode !== wasMobile) {
    if (isMobileMode) {
      mobileCurrentIndex = 0;
      renderMobileProjects();
    } else {
      currentPage = 0;
      restoreDesktopMode();
    }
  }
}

/* 이벤트 */
prevBtn.addEventListener("click", () => {
  if (isMobileMode) {
    if (mobileCurrentIndex > 0) {
      mobileCurrentIndex--;
      updateMobileUI();
    }
  } else {
    if (currentPage > 0) {
      currentPage--;
      updateUI();
    }
  }
});

nextBtn.addEventListener("click", () => {
  if (isMobileMode) {
    if (mobileCurrentIndex < projectsData.length - 1) {
      mobileCurrentIndex++;
      updateMobileUI();
    }
  } else {
    if (currentPage < totalPages - 1) {
      currentPage++;
      updateUI();
    }
  }
});

/* 리사이즈 이벤트 */
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(checkAndSwitchMode, 150);
});

/* 이미지 모달 준비 대기 */
function waitForImageModal(callback, maxAttempts = 50) {
  let attempts = 0;
  const checkInterval = setInterval(() => {
    attempts++;
    if (typeof window.openImageModal === 'function') {
      console.log("✅ window.openImageModal is ready!");
      clearInterval(checkInterval);
      callback();
    } else if (attempts >= maxAttempts) {
      console.error("❌ Timeout: window.openImageModal not found after", maxAttempts, "attempts");
      clearInterval(checkInterval);
    }
  }, 100);
}

/* 버튼 클릭 이벤트 핸들러 */
function setupButtonHandlers() {
  document.addEventListener("click", (e) => {
    const button = e.target.closest(".btn-action, .hero-project-result");

    // 버튼 클릭인 경우
    if (button) {
      const projectId = parseInt(button.dataset.projectId);
      const action = button.dataset.action;

      console.log("🎯 Button clicked - Project ID:", projectId, "Action:", action);

      // 사이트 링크는 기본 동작 허용 (새 탭에서 열림)
      if (action === "site") {
        e.stopPropagation();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const assets = projectAssets[projectId] || {};
      const items = assets[action];
      if (!items) return;

      if (action === "award") {
        window.openImageModal(items.map((item) => item.src));
      } else if (action === "certificate") {
        window.openImageModal(items);
      } else if (action === "paper") {
        window.openPDFModal(items);
      } else if (action === "patent") {
        window.openPatentModal(items);
      }

      return;
    }

    // 카드 클릭인 경우
    const card = e.target.closest(".project-card");
    if (card) {
      const project = projectsData.find((p) => p.id == card.dataset.id);
      if (project) {
        openProjectModal(project);
      }
    }
  });
}

/* 초기화 */
function init() {
  isMobileMode = window.innerWidth <= MOBILE_BREAKPOINT;

  if (isMobileMode) {
    renderMobileProjects();
  } else {
    renderProjects();
  }
}

init();

// 이미지 모달이 준비될 때까지 기다린 후 이벤트 핸들러 설정
waitForImageModal(setupButtonHandlers);
