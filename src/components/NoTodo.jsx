import img from "../assets/no-projects.png";
function NoTodo({ CreateProject }) {
  return (
    <>
      <div className="flex flex-col justify-center items-center pl-20 gap-3">
        <img className="w-20 h-20" src={img} alt="" />
        <h2 className="font-bold text-lg text-orange-950">
          No Project Selected
        </h2>
        <p className="font-medium text-sm text-orange-950">
          Select a project or get started with a new one
        </p>
        <button
          onClick={CreateProject}
          className="text-white pt-2 pb-2 pl-5 pr-5 bg-orange-950 rounded-xl"
        >
          Create new project
        </button>
      </div>
    </>
  );
}

export default NoTodo;
