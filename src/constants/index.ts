export const navData = [
  { label: "회사소개", sub: ["미션 & 비전", "조직 구성", "연혁", "오시는 길"] },
  { label: "서비스", sub: ["서비스 개요", "요금제", "고객 사례", "파트너십"] },
  { label: "리소스", sub: ["블로그", "문서 & 가이드", "웨비나", "뉴스레터"] },
  { label: "고객지원", sub: ["FAQ", "1:1 문의", "공지사항", "커뮤니티"] },
];

export const accordionItems = [
  {
    id: "a1",
    question: "서비스 이용을 시작하려면 어떻게 해야 하나요?",
    answer:
      "회원가입 후 무료 플랜으로 즉시 시작할 수 있습니다. 별도의 신용카드 입력 없이 30일 동안 모든 기능을 체험해보세요.",
  },
  {
    id: "a2",
    question: "요금제는 어떻게 구성되어 있나요?",
    answer:
      "Starter, Pro, Enterprise 세 가지 플랜을 제공합니다. 팀 규모와 사용량에 따라 월/연 단위로 선택 가능하며, 연간 구독 시 최대 20% 할인이 적용됩니다.",
  },
  {
    id: "a3",
    question: "데이터 보안은 어떻게 관리되나요?",
    answer:
      "모든 데이터는 AES-256 암호화로 저장되며 전송 중에는 TLS 1.3이 적용됩니다. SOC 2 Type II 인증을 보유하고 있으며, 국내 데이터센터에서 운영됩니다.",
  },
  {
    id: "a4",
    question: "고객 지원은 어떻게 받을 수 있나요?",
    answer:
      "평일 오전 9시부터 오후 6시까지 채팅 및 이메일 지원을 제공합니다. Enterprise 고객에게는 전담 매니저와 24/7 전화 지원이 포함됩니다.",
  },
];

export const tabItems = [
  {
    id: "overview",
    label: "개요",
    content: {
      title: "우리의 플랫폼",
      desc: "복잡한 비즈니스 워크플로우를 단순하게. 팀의 생산성을 극대화하는 올인원 솔루션으로 더 빠르게, 더 스마트하게 일하세요.",
      tags: ["자동화", "협업", "분석", "통합"],
    },
  },
  {
    id: "features",
    label: "기능",
    content: {
      title: "핵심 기능",
      desc: "실시간 협업 편집, 자동화 워크플로우, AI 기반 인사이트, 200+ 외부 서비스 연동까지. 팀이 필요한 모든 것이 한 곳에.",
      tags: ["실시간 편집", "AI 인사이트", "200+ 연동", "자동화"],
    },
  },
  {
    id: "pricing",
    label: "요금제",
    content: {
      title: "합리적인 가격",
      desc: "소규모 팀부터 대기업까지 모두를 위한 플랜. 무료로 시작해서 성장에 맞춰 유연하게 확장하세요.",
      tags: ["무료 플랜", "월/연 결제", "팀 할인", "맞춤 견적"],
    },
  },
  {
    id: "case",
    label: "고객 사례",
    content: {
      title: "함께 성장한 팀들",
      desc: "스타트업부터 포춘 500대 기업까지, 전 세계 12,000+ 팀이 저희와 함께 업무 방식을 혁신했습니다.",
      tags: ["12,000+ 팀", "전 세계", "다양한 산업", "검증된 성과"],
    },
  },
];

export const services = [
  {
    icon: "⚡",
    title: "자동화 엔진",
    color: "#6c63ff",
    desc: "반복 업무를 AI가 처리합니다. 승인 플로우, 데이터 동기화, 알림까지 코드 없이 설정하세요.",
    tags: ["No-Code", "트리거", "스케줄링"],
  },
  {
    icon: "🔗",
    title: "200+ 연동",
    color: "#ff6b6b",
    desc: "Slack, Notion, Salesforce, HubSpot 등 이미 쓰고 있는 툴과 즉시 연결됩니다.",
    tags: ["OAuth", "Webhook", "API"],
  },
  {
    icon: "📊",
    title: "실시간 분석",
    color: "#43d4a0",
    desc: "팀 퍼포먼스, 고객 행동, 매출 지표를 실시간 대시보드로 한눈에 파악하세요.",
    tags: ["BI", "리포트", "알림"],
  },
  {
    icon: "🛡️",
    title: "엔터프라이즈 보안",
    color: "#f9a825",
    desc: "SOC2 Type II, AES-256, SSO, SAML. 금융·의료 기관도 안심하고 도입할 수 있는 수준.",
    tags: ["SOC2", "SSO", "감사로그"],
  },
  {
    icon: "🤝",
    title: "팀 협업",
    color: "#29b6f6",
    desc: "실시간 공동 편집, 댓글, 버전 관리. 원격 팀도 같은 공간에서 일하는 경험을 제공합니다.",
    tags: ["실시간", "권한관리", "히스토리"],
  },
  {
    icon: "🌏",
    title: "글로벌 인프라",
    color: "#ec407a",
    desc: "서울·도쿄·싱가포르·프랑크푸르트 멀티 리전 배포. 레이턴시 50ms 미만 보장.",
    tags: ["CDN", "멀티리전", "SLA 99.99%"],
  },
];

export const statsData = [
  { value: "12,000+", label: "글로벌 고객사" },
  { value: "99.9%", label: "SLA 업타임" },
  { value: "200+", label: "서비스 연동" },
  { value: "50ms↓", label: "평균 레이턴시" },
];

export const timeline = [
  { year: "2019", event: "서울 창업, 시드 투자 유치" },
  { year: "2020", event: "베타 런칭 · 첫 100개 팀" },
  { year: "2021", event: "시리즈 A · 아시아 확장" },
  { year: "2022", event: "1,000개 고객사 달성" },
  { year: "2023", event: "시리즈 B · 글로벌 데이터센터" },
  { year: "2024", event: "AI 기능 전면 통합" },
  { year: "2025", event: "혁신 어워드 수상 · IPO 준비" },
];

export const heroBanners = [
  {
    bg: "linear-gradient(135deg,#1a0a3e 0%,#0d1b4b 100%)",
    accent: "#6c63ff",
    label: "AUTOMATION",
    title: "반복 업무는\nAI에게 맡기세요",
    sub: "스마트 자동화로 팀의 시간을 되찾아 드립니다",
  },
  {
    bg: "linear-gradient(135deg,#0d2b1e 0%,#001a2c 100%)",
    accent: "#43d4a0",
    label: "ANALYTICS",
    title: "데이터가 말하는\n인사이트",
    sub: "실시간 대시보드로 비즈니스의 맥을 짚으세요",
  },
  {
    bg: "linear-gradient(135deg,#2b0a0a 0%,#1a0020 100%)",
    accent: "#ff6b6b",
    label: "INTEGRATION",
    title: "모든 툴을\n하나로 연결",
    sub: "200개 이상의 서비스와 즉시 연동됩니다",
  },
];
