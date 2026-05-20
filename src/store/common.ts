import { create } from "zustand";

type ModalComponent = React.ComponentType<{
  onClose: () => void;
}>;

type ModalStore = {
  modals: ModalComponent[];
  openModal: (modal: ModalComponent) => void;
  closeModal: (index: number) => void;
  clearModals: () => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  modals: [],

  openModal: (modal) =>
    set((state) => ({
      modals: [...state.modals, modal],
    })),

  closeModal: (index) =>
    set((state) => ({
      modals: state.modals.filter((_, i) => i !== index),
    })),

  clearModals: () =>
    set({
      modals: [],
    }),
}));
