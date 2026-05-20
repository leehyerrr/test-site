import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type ModalContextType = {
  onClose: () => void;
  titleId: string;
  bodyId: string;
};

const ModalContext = createContext<ModalContextType | null>(null);

function useModalContext() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error(
      "SampleModal compound components must be inside SampleModal",
    );
  }

  return context;
}

type RootProps = {
  children: ReactNode;
  onClose: () => void;
};

function Root({ children, onClose }: RootProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // 모달 열기 전 포커스 기억
  const previousFocusedElement = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const bodyId = useId();

  useLayoutEffect(() => {
    previousFocusedElement.current = document.activeElement as HTMLElement;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // 모달 첫 포커스
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      // 초점 회귀
      previousFocusedElement.current?.focus();
    };
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }

    if (e.key !== "Tab") return;

    const focusable =
      dialogRef.current?.querySelectorAll<HTMLElement>(
        `
          button,
          [href],
          input,
          select,
          textarea,
          [tabindex]:not([tabindex="-1"])
        `,
      ) ?? [];

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <ModalContext.Provider value={{ onClose, titleId, bodyId }}>
      <div className="modal-overlay" aria-hidden="true" onClick={onClose}>
        <div
          ref={dialogRef}
          className="modal-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={bodyId}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>
  );
}

function Header({ children }: { children: ReactNode }) {
  const { titleId } = useModalContext();

  return (
    <div className="modal-header">
      <h2 id={titleId} className="modal-title">
        {children}
      </h2>
    </div>
  );
}

function Body({ children }: { children: ReactNode }) {
  const { bodyId } = useModalContext();

  return (
    <div id={bodyId} className="modal-body">
      {children}
    </div>
  );
}

function Footer({ children }: { children: ReactNode }) {
  return <div className="modal-footer">{children}</div>;
}

function CloseButton() {
  const { onClose } = useModalContext();

  return (
    <button
      type="button"
      onClick={onClose}
      className="modal-close"
      aria-label="모달 닫기"
    >
      닫기
    </button>
  );
}

const Modal = Object.assign(Root, {
  Header,
  Body,
  Footer,
  CloseButton,
});

export default Modal;
