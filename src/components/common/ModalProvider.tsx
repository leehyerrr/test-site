import { useEffect } from "react";
import { useModalStore } from "../../store/common";
import { useLocation } from "react-router-dom";
import { createPortal } from "react-dom";

export default function ModalProvider() {
  const { modals, closeModal, clearModals } = useModalStore();
  const location = useLocation();

  useEffect(() => {
    clearModals();
  }, [location.pathname, clearModals]);

  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) return null;

  return createPortal(
    <>
      {modals.map((Modal, index) => (
        <Modal key={index} onClose={() => closeModal(index)} />
      ))}
    </>,
    modalRoot,
  );
}
