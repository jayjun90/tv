const DUTIES = [
  {
    id: "essential-care",
    category: "health",
    categoryLabel: "보건의료",
    title: "필수의료 및 지역의료 강화",
    summary: "중증·응급·분만·소아 등 필수의료 분야의 의료 인력과 인프라를 확충해 지역 어디서나 적시에 치료받을 수 있는 체계를 구축합니다.",
    target: "전 국민 (특히 의료취약지 및 필수의료 이용 환자)",
    benefit: "권역응급의료센터·달빛어린이병원 확대 및 필수의료 수가 개선",
    howTo: "응급의료포털(E-Gen) 또는 119를 통해 인근 응급·야간 진료기관 확인"
  },
  {
    id: "health-insurance",
    category: "health",
    categoryLabel: "보건의료",
    title: "건강보험 보장성 및 지속가능성",
    summary: "고액 의료비로 인한 가계 부담을 줄이고, 합리적 의료 이용을 유도해 건강보험 제도의 지속가능성을 높입니다.",
    target: "건강보험 가입자 및 피부양자",
    benefit: "본인부담상한제 적용, 중증·희귀질환 치료제 급여 확대",
    howTo: "국민건강보험공단 누리집 또는 'The건강보험' 앱에서 환급금 및 급여 조회"
  },
  {
    id: "basic-livelihood",
    category: "welfare",
    categoryLabel: "사회복지",
    title: "국민기초생활보장제도",
    summary: "생활이 어려운 국민에게 생계·의료·주거·교육 급여를 지원하여 최저생활을 보장하고 자립을 돕습니다.",
    target: "소득인정액이 기준 중위소득 일정 비율 이하인 가구",
    benefit: "생계급여, 의료급여, 주거급여, 교육급여 맞춤형 지원",
    howTo: "거주지 읍·면·동 주민센터 방문 또는 복지로(bokjiro.go.kr) 온라인 신청"
  },
  {
    id: "emergency-welfare",
    category: "welfare",
    categoryLabel: "사회복지",
    title: "긴급복지지원 및 위기가구 발굴",
    summary: "실직, 질병, 재해 등 갑작스러운 위기 상황으로 생계 유지가 곤란한 가구에 신속하게 생계·의료·주거비를 지원합니다.",
    target: "갑작스러운 위기 사유가 발생한 저소득 가구",
    benefit: "선지원 후심사 원칙에 따른 긴급 생계비·의료비·주거비 지원",
    howTo: "보건복지상담센터(☎ 129) 또는 시·군·구청, 읍·면·동 주민센터 즉시 신청"
  },
  {
    id: "parent-benefit",
    category: "family",
    categoryLabel: "인구·아동·가족",
    title: "부모급여 및 아동수당 지원",
    summary: "출산과 양육에 따른 경제적 부담을 완화하고 아이와 부모가 함께 행복한 돌봄 환경을 조성합니다.",
    target: "0~1세 영아 가정(부모급여) 및 만 8세 미만 아동 가정(아동수당)",
    benefit: "매월 현금 급여 지급 및 어린이집 이용 시 보육료 바우처 연계",
    howTo: "출생신고 시 행복출산 원스톱 서비스 또는 복지로·정부24 온라인 신청"
  },
  {
    id: "child-protection",
    category: "family",
    categoryLabel: "인구·아동·가족",
    title: "아동보호 및 자립준비청년 지원",
    summary: "학대 피해 아동 보호와 보호종료아동(자립준비청년)의 안정적인 사회 정착을 위한 주거·자립수당을 지원합니다.",
    target: "보호대상아동 및 보호종료 후 5년 이내 자립준비청년",
    benefit: "자립수당 지급, 자립정착금, 주거 및 맞춤형 사례관리 지원",
    howTo: "아동권리보장원 및 각 시·도 자립지원전담기관 문의"
  },
  {
    id: "basic-pension",
    category: "senior",
    categoryLabel: "노인·장애인",
    title: "기초연금 및 노인일자리 지원",
    summary: "어르신의 안정적인 노후 소득을 보장하고 활기찬 사회 참여를 위한 다양한 일자리를 제공합니다.",
    target: "만 65세 이상 소득인정액이 선정기준액 이하인 어르신",
    benefit: "매월 기초연금 지급 및 공익활동·사회서비스형 노인일자리 연계",
    howTo: "국민연금공단 지사, 읍·면·동 주민센터 또는 복지로 온라인 신청"
  },
  {
    id: "long-term-care",
    category: "senior",
    categoryLabel: "노인·장애인",
    title: "노인장기요양보험",
    summary: "고령이나 노인성 질병으로 일상생활이 어려운 어르신에게 신체활동·가사지원 및 요양시설 서비스를 제공합니다.",
    target: "만 65세 이상 또는 노인성 질병을 가진 65세 미만 중 장기요양등급 판정자",
    benefit: "방문요양, 방문목욕, 주·야간보호, 노인요양시설 이용 비용 지원",
    howTo: "국민건강보험공단 지사 또는 온라인(노인장기요양보험 누리집) 등급 신청"
  },
  {
    id: "disability-support",
    category: "senior",
    categoryLabel: "노인·장애인",
    title: "장애인 활동지원 및 발달장애인 돌봄",
    summary: "장애인의 자립생활을 돕고 가족의 돌봄 부담을 덜어주기 위해 활동지원사와 주간활동 서비스를 제공합니다.",
    target: "만 6세~65세 미만 등록 장애인 및 발달장애인",
    benefit: "활동지원급여(바우처), 발달장애인 주간·방과후 활동서비스",
    howTo: "거주지 읍·면·동 주민센터 방문 또는 복지로 온라인 신청"
  }
];

const LIFECYCLE_PROGRAMS = {
  infant: [
    {
      title: "첫만남이용권",
      desc: "출생아당 초기 양육 부담을 덜어주는 바우처(국민행복카드)를 지원합니다.",
      meta: "대상: 출생신고된 모든 아동 · 신청: 주민센터 / 복지로"
    },
    {
      title: "부모급여",
      desc: "만 0~1세 영아를 가정에서 양육하는 부모에게 매월 양육비를 지원합니다.",
      meta: "대상: 만 0~1세 아동 가정 · 신청: 행복출산 원스톱 서비스"
    },
    {
      title: "영유아 건강검진",
      desc: "성장·발달 단계에 맞춘 무료 건강검진 및 구강검진을 제공합니다.",
      meta: "대상: 생후 14일~71개월 영유아 · 이용: 지정 검진기관"
    },
    {
      title: "보육료 · 유아학비 지원",
      desc: "어린이집 또는 유치원 이용 시 보육료와 누리과정 유아학비를 지원합니다.",
      meta: "대상: 어린이집·유치원 재원 아동 · 신청: 복지로"
    }
  ],
  youth: [
    {
      title: "아동수당",
      desc: "아동의 건강한 성장을 위해 만 8세 미만까지 매월 수당을 지급합니다.",
      meta: "대상: 만 8세 미만 아동 · 신청: 주민센터 / 복지로"
    },
    {
      title: "청년내일저축계좌",
      desc: "일하는 저소득 청년이 매월 저축하면 정부가 근로소득장려금을 매칭 적립합니다.",
      meta: "대상: 기준 중위소득 100% 이하 근로 청년 · 신청: 복지로"
    },
    {
      title: "자립준비청년 자립수당",
      desc: "아동복지시설 등에서 보호가 종료된 청년의 홀로서기를 돕기 위해 매월 수당을 지원합니다.",
      meta: "대상: 보호종료 후 5년 이내 청년 · 신청: 주민센터"
    },
    {
      title: "전국민 마음투자 지원사업",
      desc: "우울·불안 등 정서적 어려움이 있는 청년과 국민에게 전문 심리상담을 지원합니다.",
      meta: "대상: 심리상담이 필요한 국민 · 신청: 주민센터 / 복지로"
    }
  ],
  adult: [
    {
      title: "국민기초생활보장 (생계·의료·주거·교육)",
      desc: "소득과 재산이 기준 이하인 가구에 맞춤형 급여를 제공하여 기본 생활을 보장합니다.",
      meta: "대상: 기준 중위소득 이하 가구 · 신청: 주민센터 / 복지로"
    },
    {
      title: "긴급복지지원제도",
      desc: "실직·질병·화재 등 위기상황 발생 시 신속하게 생계비와 의료비를 지원합니다.",
      meta: "대상: 위기 사유 발생 저소득 가구 · 문의: ☎ 129"
    },
    {
      title: "재난적의료비 지원",
      desc: "과도한 의료비 지출로 경제적 어려움을 겪는 가구에 본인부담 의료비 일부를 지원합니다.",
      meta: "대상: 질환 구분 없이 소득·재산 기준 충족 가구 · 문의: 건보공단"
    },
    {
      title: "자활근로 및 자산형성지원",
      desc: "근로 능력이 있는 저소득층에게 일자리와 자립 역량 강화 교육을 제공합니다.",
      meta: "대상: 기초수급자 및 차상위계층 · 문의: 지역자활센터"
    }
  ],
  senior: [
    {
      title: "기초연금",
      desc: "만 65세 이상 어르신의 안정적인 노후 생활을 위해 매월 연금을 지급합니다.",
      meta: "대상: 만 65세 이상 소득인정액 기준 충족자 · 신청: 국민연금공단 / 주민센터"
    },
    {
      title: "노인장기요양보험",
      desc: "거동이 불편한 어르신에게 방문요양, 주야간보호, 요양시설 서비스를 제공합니다.",
      meta: "대상: 장기요양등급 판정 어르신 · 신청: 국민건강보험공단"
    },
    {
      title: "노인일자리 및 사회활동 지원",
      desc: "어르신의 경력과 역량을 활용할 수 있는 다양한 일자리를 연계합니다.",
      meta: "대상: 만 60세 또는 65세 이상 어르신 · 신청: 노인복지관 / 시니어클럽"
    },
    {
      title: "노인맞춤돌봄서비스",
      desc: "독거노인 등 돌봄이 필요한 어르신께 안전 확인, 생활교육, 가사지원을 제공합니다.",
      meta: "대상: 만 65세 이상 취약 어르신 · 신청: 주민센터"
    }
  ],
  disability: [
    {
      title: "장애인 활동지원 서비스",
      desc: "일상생활과 사회활동이 어려운 장애인에게 활동지원사가 방문하여 서비스를 제공합니다.",
      meta: "대상: 만 6세~65세 미만 등록 장애인 · 신청: 주민센터 / 복지로"
    },
    {
      title: "장애인연금 · 장애수당",
      desc: "근로능력 상실 또는 감소로 인한 소득 보전 및 추가 비용을 지원합니다.",
      meta: "대상: 만 18세 이상 중증·경증 등록 장애인 · 신청: 주민센터"
    },
    {
      title: "발달장애인 주간·방과후 활동서비스",
      desc: "발달장애인의 의미 있는 낮 시간 활동과 보호자의 돌봄 부담 경감을 지원합니다.",
      meta: "대상: 등록 발달장애인 · 신청: 주민센터"
    },
    {
      title: "장애인 보조기기 교부",
      desc: "저소득 등록 장애인의 생활 편의를 높이기 위한 맞춤형 보조기기를 지원합니다.",
      meta: "대상: 기초수급·차상위 등록 장애인 · 신청: 주민센터"
    }
  ]
};

const SERVICE_DETAILS = {
  bokjiro: {
    badge: "온라인 복지포털",
    title: "복지로 (bokjiro.go.kr)",
    summary: "대한민국 대표 복지포털로, 내가 받을 수 있는 복지 서비스를 한 번에 찾고 온라인으로 신청할 수 있습니다.",
    details: [
      "<strong>주요 기능:</strong> 복지서비스 모의계산, 온라인 신청, 복지급여 계좌변경, 복지위기 알림",
      "<strong>이용 방법:</strong> PC(bokjiro.go.kr) 또는 모바일 앱 '복지로' 접속 후 간편인증 로그인",
      "<strong>문의처:</strong> 복지로 상담센터 ☎ 1566-0313"
    ]
  },
  call129: {
    badge: "24시간 상담",
    title: "보건복지상담센터 (☎ 129)",
    summary: "보건복지 정책 안내부터 긴급복지지원, 위기가구 신고까지 국번 없이 129번으로 상담받을 수 있습니다.",
    details: [
      "<strong>일반 상담:</strong> 평일 09:00 ~ 18:00 (복지, 보건의료, 국민연금, 건강보험 등)",
      "<strong>긴급·위기 상담:</strong> 연중무휴 24시간 운영 (긴급복지, 아동·노인학대, 자살예방 등)",
      "<strong>이용 방법:</strong> 전화 ☎ 129 또는 모바일 앱 '129 보건복지상담'"
    ]
  },
  egen: {
    badge: "응급·진료",
    title: "응급의료포털 (E-Gen)",
    summary: "야간·휴일 진료 병원, 약국 및 실시간 응급실 병상 현황을 즉시 확인할 수 있습니다.",
    details: [
      "<strong>주요 기능:</strong> 내 주변 응급실·병원·약국 찾기, 달빛어린이병원 안내, 자동심장충격기(AED) 위치",
      "<strong>이용 방법:</strong> e-gen.or.kr 접속 또는 '응급의료정보제공' 앱 이용",
      "<strong>응급 상황 시:</strong> 즉시 ☎ 119 연락"
    ]
  },
  insurance: {
    badge: "사회보험",
    title: "국민건강보험 · 국민연금 안내",
    summary: "전 국민 의료 보장과 노후 소득 보장을 위한 양대 사회보험 핵심 서비스를 안내합니다.",
    details: [
      "<strong>국민건강보험공단 (☎ 1577-1000):</strong> 건강검진 대상 조회, 본인부담상한제 환급, 장기요양보험 신청",
      "<strong>국민연금공단 (☎ 1355):</strong> 예상 연금액 조회, 노령·장애·유족연금 청구, 기초연금 신청"
    ]
  }
};

const NEWS_ITEMS = [
  { tag: "정책브리핑", title: "지역·필수의료 강화를 위한 권역별 의료 협력 네트워크 확대 추진", date: "2026-12-01" },
  { tag: "복지안내", title: "동절기 취약계층 난방비 및 위기가구 집중 발굴·지원 기간 운영", date: "2026-11-28" },
  { tag: "보육·아동", title: "부모급여 및 첫만남이용권 온라인 신청 절차 간소화 안내", date: "2026-11-22" },
  { tag: "노인복지", title: "어르신 사회참여 확대를 위한 내년도 노인일자리 참여자 모집 안내", date: "2026-11-15" }
];

// DOM Elements
const dutiesGrid = document.getElementById("dutiesGrid");
const lifecycleGrid = document.getElementById("lifecycleGrid");
const newsList = document.getElementById("newsList");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchFeedback = document.getElementById("searchFeedback");

const modal = document.getElementById("detailModal");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalDetails = document.getElementById("modalDetails");
const modalClose = document.getElementById("modalClose");
const modalConfirm = document.getElementById("modalConfirm");

let currentCategory = "all";
let currentSearch = "";

function renderDuties() {
  const filtered = DUTIES.filter((item) => {
    const matchCategory = currentCategory === "all" || item.category === currentCategory;
    const keyword = currentSearch.trim().toLowerCase();
    const matchKeyword =
      !keyword ||
      item.title.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.categoryLabel.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  if (filtered.length === 0) {
    dutiesGrid.innerHTML = `<p style="grid-column: 1 / -1; color: var(--text-muted); padding: 24px 0;">검색 조건에 맞는 주요 업무가 없습니다. 다른 키워드로 검색해 보세요.</p>`;
    return;
  }

  dutiesGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="duty-card">
        <div>
          <span class="card-cat">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <button class="card-action" data-duty-id="${item.id}">자세히 보기 →</button>
      </article>
    `
    )
    .join("");
}

function renderLifecycle(stage) {
  const items = LIFECYCLE_PROGRAMS[stage] || [];
  lifecycleGrid.innerHTML = items
    .map(
      (item) => `
      <article class="lifecycle-card">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="lifecycle-meta">${item.meta}</span>
      </article>
    `
    )
    .join("");
}

function renderNews() {
  newsList.innerHTML = NEWS_ITEMS.map(
    (item) => `
    <div class="news-item">
      <div class="news-left">
        <span class="news-tag">${item.tag}</span>
        <span class="news-title">${item.title}</span>
      </div>
      <span class="news-date">${item.date}</span>
    </div>
  `
  ).join("");
}

function openModal({ badge, title, summary, detailsHtml }) {
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalSummary.textContent = summary;
  modalDetails.innerHTML = detailsHtml;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

// Event Listeners
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentCategory = btn.dataset.category;
    renderDuties();
  });
});

document.querySelectorAll(".pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderLifecycle(btn.dataset.stage);
  });
});

dutiesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-duty-id]");
  if (!btn) return;
  const duty = DUTIES.find((d) => d.id === btn.dataset.dutyId);
  if (!duty) return;
  openModal({
    badge: duty.categoryLabel,
    title: duty.title,
    summary: duty.summary,
    detailsHtml: `
      <div><strong>지원 대상:</strong> ${duty.target}</div>
      <div><strong>주요 내용:</strong> ${duty.benefit}</div>
      <div><strong>이용·신청 방법:</strong> ${duty.howTo}</div>
    `
  });
});

document.querySelectorAll("[data-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = SERVICE_DETAILS[btn.dataset.service];
    if (!info) return;
    openModal({
      badge: info.badge,
      title: info.title,
      summary: info.summary,
      detailsHtml: info.details.map((line) => `<div>${line}</div>`).join("")
    });
  });
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  currentSearch = searchInput.value;
  currentCategory = "all";
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const isAll = b.dataset.category === "all";
    b.classList.toggle("active", isAll);
    b.setAttribute("aria-selected", String(isAll));
  });
  renderDuties();

  if (currentSearch.trim()) {
    searchFeedback.textContent = `'${currentSearch.trim()}' 검색 결과를 아래 주요 업무 영역에 표시했습니다.`;
    document.getElementById("duties").scrollIntoView({ behavior: "smooth" });
  } else {
    searchFeedback.textContent = "";
  }
});

modalClose.addEventListener("click", closeModal);
modalConfirm.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Initial render
renderDuties();
renderLifecycle("infant");
renderNews();
