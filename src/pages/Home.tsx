import { useModalStore } from "../store/common";
import Modal from "../components/common/Modal";
import { TabList, TabPanel, TabProvider } from "../components/common/Tap";
import {
  AccordionItem,
  AccordionProvider,
} from "../components/common/Accordion";
import { accordionItems } from "../constants";

export default function Home() {
  const openModal = useModalStore((s) => s.openModal);

  const handleOpen = () => {
    openModal(({ onClose }) => (
      <Modal onClose={onClose}>
        <Modal.Header>About Modal</Modal.Header>
        <Modal.Body>About 페이지에서 열렸습니다.</Modal.Body>
        <Modal.Footer>
          <Modal.CloseButton />
        </Modal.Footer>
      </Modal>
    ));
  };

  const handleOpen2 = () => {
    openModal(({ onClose }) => (
      <Modal onClose={onClose}>
        <Modal.Header>About Modal2</Modal.Header>
        <Modal.Body>About 페이지에서 열렸습니다.2</Modal.Body>
        <Modal.Footer>
          <Modal.CloseButton />
        </Modal.Footer>
      </Modal>
    ));
  };
  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <div className="blob blob1" />
          <div className="blob blob2" />
          <div className="grid-lines" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">🚀 2025 혁신 어워드 수상</div>
          <h1 className="hero-title">
            팀의 잠재력을
            <br />
            <em>극대화</em>하는
            <br />
            플랫폼
          </h1>
          <p className="hero-sub">
            복잡함을 단순하게. 반복을 자동으로.
            <br />더 중요한 일에 집중할 시간을 돌려드립니다.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={handleOpen}>
              무료로 시작하기
            </button>
            <button className="btn-hero-ghost" onClick={handleOpen2}>
              영업팀 문의 →
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>12,000+</strong>
              <span>고객사</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>99.9%</strong>
              <span>업타임</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>4.9★</strong>
              <span>평점</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section tab-section">
        <div className="container">
          <div className="section-label">WHAT WE OFFER</div>
          <h2 className="section-title">
            모든 것이 연결된
            <br />
            하나의 플랫폼
          </h2>
          <TabProvider defaultTab="overview">
            <TabList />
            <TabPanel />
          </TabProvider>
        </div>
      </section>

      <section className="section accordion-section">
        <div className="container two-col">
          <div className="col-left">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">
              자주 묻는
              <br />
              질문들
            </h2>
            <p className="section-desc">
              더 궁금한 점이 있으신가요?
              <br />
              언제든지 고객팀에 문의해주세요.
            </p>
          </div>
          <div className="col-right">
            <AccordionProvider defaultOpen="a1">
              {accordionItems.map((item) => (
                <AccordionItem key={item.id} {...item} />
              ))}
            </AccordionProvider>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>지금 바로 시작하세요</h2>
            <p>신용카드 없이 30일 무료 체험. 언제든 취소 가능.</p>
            <div className="cta-btns">
              {/* <ModalTrigger id="demo"><button className="btn-hero-primary">무료 체험 시작</button></ModalTrigger>
              <ModalTrigger id="contact"><button className="btn-hero-ghost">전문가 상담 →</button></ModalTrigger> */}
              <button className="btn-hero-primary" onClick={handleOpen}>
                무료로 시작하기
              </button>
              <button className="btn-hero-ghost" onClick={handleOpen2}>
                영업팀 문의 →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
