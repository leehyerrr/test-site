import {
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  useEffect,
  type ReactNode,
  type KeyboardEvent,
} from "react";

type AccordionContextType = {
  openItem: string | null;
  toggle: (id: string) => void;
  registerTrigger: (id: string, el: HTMLButtonElement | null) => void;
  moveFocus: (
    currentId: string,
    direction: "next" | "prev" | "first" | "last",
  ) => void;
};

const AccordionContext = createContext<AccordionContextType | null>(null);

function useAccordion() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("Accordion components must be inside AccordionProvider");
  }

  return context;
}

export function AccordionProvider({
  children,
  defaultOpen = null,
}: {
  children: ReactNode;
  defaultOpen?: string | null;
}) {
  const [openItem, setOpenItem] = useState<string | null>(defaultOpen);

  const triggerRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());

  const toggle = (id: string) => setOpenItem((p) => (p === id ? null : id));

  const registerTrigger = (id: string, el: HTMLButtonElement | null) => {
    triggerRefs.current.set(id, el);
  };

  const moveFocus = (
    currentId: string,
    direction: "next" | "prev" | "first" | "last",
  ) => {
    const ids = [...triggerRefs.current.keys()];
    const currentIndex = ids.indexOf(currentId);

    let next = currentIndex;

    switch (direction) {
      case "next":
        next = (currentIndex + 1) % ids.length;
        break;
      case "prev":
        next = (currentIndex - 1 + ids.length) % ids.length;
        break;
      case "first":
        next = 0;
        break;
      case "last":
        next = ids.length - 1;
        break;
    }

    triggerRefs.current.get(ids[next])?.focus();
  };

  return (
    <AccordionContext.Provider
      value={{
        openItem,
        toggle,
        registerTrigger,
        moveFocus,
      }}
    >
      {children}
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  id,
  question,
  answer,
}: {
  id: string;
  question: ReactNode;
  answer: ReactNode;
}) {
  const { openItem, toggle, registerTrigger, moveFocus } = useAccordion();

  const isOpen = openItem === id;

  const buttonId = useId();
  const panelId = useId();

  const panelRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (panelRef.current) {
      setHeight(isOpen ? panelRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveFocus(id, "next");
        break;
      case "ArrowUp":
        e.preventDefault();
        moveFocus(id, "prev");
        break;
      case "Home":
        e.preventDefault();
        moveFocus(id, "first");
        break;
      case "End":
        e.preventDefault();
        moveFocus(id, "last");
        break;
    }
  };

  return (
    <div className={`accordion-item ${isOpen ? "open" : ""}`}>
      <h3>
        <button
          ref={(el) => registerTrigger(id, el)}
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="accordion-trigger"
          onClick={() => toggle(id)}
          onKeyDown={handleKeyDown}
        >
          <span>{question}</span>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="accordion-icon"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="accordion-wrapper"
        style={{
          maxHeight: `${height}px`,
          overflow: "hidden",
          transition: "max-height 300ms ease",
        }}
      >
        <div ref={panelRef} className="accordion-body">
          <div>{answer}</div>
        </div>
      </div>
    </div>
  );
}
