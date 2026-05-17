import useModal from "../hooks/useModal";

// import { useAppContext  } from "../App";
function AddProjects() {
  // const contextUser = useAppContext();

  // const { setModalType } = contextUser;
  const setModalType = useModal((state) => state.setModalType);

  return (
    <button
      type="button"
      onClick={() => {
        console.log("clicked");
        setModalType("addProject");
      }}
      className="w-full py-3 rounded-xl bg-stone-700 hover:bg-stone-600 transition font-medium text-sm md:text-base"
    >
      + Add Project
    </button>
  );
}

export default AddProjects;
 