import {
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { tabItems } from "../../constants";

type TabContextType = {
  activeTab: string;
  setActiveTab: (id: string) => void;
  registerTab: (id: string, el: HTMLButtonElement | null) => void;
  moveFocus: (
    currentId: string,
    direction: "next" | "prev" | "first" | "last",
  ) => void;
};

const TabContext = createContext<TabContextType | null>(null);

function useTab() {
  const context = useContext(TabContext);

  if (!context) {
    throw new Error("Tab components must be inside TabProvider");
  }

  return context;
}

type ProviderProps = {
  children: ReactNode;
  defaultTab: string;
};

export function TabProvider({ children, defaultTab }: ProviderProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const tabRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());

  const registerTab = (id: string, el: HTMLButtonElement | null) => {
    tabRefs.current.set(id, el);
  };

  const moveFocus = (
    currentId: string,
    direction: "next" | "prev" | "first" | "last",
  ) => {
    const ids = tabItems.map((t) => t.id);
    const currentIndex = ids.indexOf(currentId);

    let nextIndex = currentIndex;

    switch (direction) {
      case "next":
        nextIndex = (currentIndex + 1) % ids.length;
        break;

      case "prev":
        nextIndex = (currentIndex - 1 + ids.length) % ids.length;
        break;

      case "first":
        nextIndex = 0;
        break;

      case "last":
        nextIndex = ids.length - 1;
        break;
    }

    const nextId = ids[nextIndex];

    setActiveTab(nextId);
    tabRefs.current.get(nextId)?.focus();
  };

  return (
    <TabContext.Provider
      value={{
        activeTab,
        setActiveTab,
        registerTab,
        moveFocus,
      }}
    >
      {children}
    </TabContext.Provider>
  );
}

export function TabList() {
  const { activeTab, setActiveTab, registerTab, moveFocus } = useTab();

  const listId = useId();

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        moveFocus(id, "next");
        break;

      case "ArrowLeft":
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
    <div className="tab-list" role="tablist" aria-label="서비스 탭" id={listId}>
      {tabItems.map((t) => {
        const selected = activeTab === t.id;

        return (
          <button
            key={t.id}
            ref={(el) => registerTab(t.id, el)}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={selected}
            aria-controls={`panel-${t.id}`}
            tabIndex={selected ? 0 : -1}
            className={`tab-btn ${selected ? "active" : ""}`}
            onClick={() => setActiveTab(t.id)}
            onKeyDown={(e) => handleKeyDown(e, t.id)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel() {
  const { activeTab } = useTab();

  const item = tabItems.find((t) => t.id === activeTab);

  if (!item) return null;

  return (
    <div
      key={activeTab}
      id={`panel-${activeTab}`}
      role="tabpanel"
      aria-labelledby={`tab-${activeTab}`}
      tabIndex={0}
      className="tab-panel"
    >
      <h3>{item.content.title}</h3>
      <p>{item.content.desc}</p>

      <div className="tab-tags">
        {item.content.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
