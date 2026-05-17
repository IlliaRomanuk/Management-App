import { create } from "zustand";

type ModalType = "none" | "addProject" | "editProject" | "editTask";
type ModalStore = {
  modalType: ModalType;
  setModalType: (type: ModalType) => void;
};

const useModal = create<ModalStore>(
    (set) => ({
      modalType: "none" as ModalType,
      setModalType: (modalType: ModalType) => set({ modalType }),
    }));
export default useModal;
