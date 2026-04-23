function AddProjects({ AddProject }) {
  return (
    <>
      <button
        onClick={AddProject}
        className="pt-5 pb-5 pl-10 pr-10 bg-gray-800 rounded-2xl mt-10 "
      >
        +Add Project
      </button>
    </>
  );
}

export default AddProjects;
