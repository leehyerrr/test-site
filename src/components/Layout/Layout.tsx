import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect, useLayoutEffect } from "react";
import ModalProvider from "../common/ModalProvider";
import Modal from "../common/Modal";
import { navData } from "../../constants";
import { useModalStore } from "../../store/common";

import { AccordionProvider, AccordionItem } from "../common/Accordion";

export default function Layout() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openModal = useModalStore((s) => s.openModal);
  const location = useLocation();

  useLayoutEffect(() => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [location.key]);

  // useEffect(() => {
  //   setIsMobileMenuOpen(false);
  // }, [location.pathname]);

  const handleOpen = () => {
    openModal(({ onClose }) => (
      <Modal onClose={onClose}>
        <Modal.Header>Modal1</Modal.Header>
        <Modal.Body>
          <button className="btn-primary" onClick={handleOpen2}>
            데모 신청
          </button>
        </Modal.Body>
        <Modal.Footer>
          <Modal.CloseButton />
        </Modal.Footer>
      </Modal>
    ));
  };

  const handleOpen2 = () => {
    openModal(({ onClose }) => (
      <Modal onClose={onClose}>
        <Modal.Header>Modal2</Modal.Header>
        <Modal.Body>모달2</Modal.Body>
        <Modal.Footer>
          <Modal.CloseButton />
        </Modal.Footer>
      </Modal>
    ));
  };

  return (
    <div style={{ paddingTop: "var(--header-h)" }}>
      <header className="site-header">
        <div className="header-inner">
          <Link className="logo" to="/">
            <span className="logo-mark">◆</span>
            <span className="logo-text">NEXUS</span>
          </Link>

          {/* desktop */}
          <nav
            className="gnb desktop-only"
            onMouseLeave={() => setHovered(null)}
          >
            {navData.map((item) => (
              <div
                key={item.label}
                className={`gnb-item ${hovered === item.label ? "active" : ""}`}
                onMouseEnter={() => setHovered(item.label)}
              >
                <button className="gnb-label" type="button">
                  {item.label}
                </button>

                <div className="gnb-dropdown">
                  <div className="gnb-dropdown-inner">
                    {item.sub.map((s) => (
                      <Link
                        key={s}
                        to="/about"
                        className="gnb-sub-item"
                        onClick={() => setHovered(null)}
                      >
                        {s}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* mobile hamburger */}
          <button
            className="mobile-menu-btn mobile-only"
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen((p) => !p)}
          >
            ☰
          </button>

          <div className="header-cta desktop-only">
            <button className="btn-ghost" onClick={handleOpen}>
              문의
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-menu"
            className="mobile-nav mobile-only"
            aria-label="모바일 메뉴"
          >
            <AccordionProvider>
              {navData.map((item) => (
                <AccordionItem
                  key={item.label}
                  id={item.label}
                  question={item.label}
                  answer={
                    <div className="mobile-submenu">
                      {item.sub.map((s) => (
                        <Link
                          key={s}
                          to="/about"
                          className="mobile-sub-link"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {s}
                        </Link>
                      ))}
                    </div>
                  }
                />
              ))}
            </AccordionProvider>

            <button className="btn-ghost mobile-contact" onClick={handleOpen}>
              문의
            </button>
          </nav>
        )}
      </header>

      <Outlet />
      <ModalProvider />
    </div>
  );
}
