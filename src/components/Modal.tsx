import { useState, useMemo, useEffect } from "react";
// import { useAppContext } from "../App";
import { Project, Task } from "../types/project";
import useProject from "../hooks/useProjekt";
import useModal from "../hooks/useModal";

interface Props {
  project: Project | null;
  task: Task | null;
}

type Mode = "addProject" | "editProject" | "editTask" | "none";
function Modal({ project, task }: Props) {
  // const { dispatch, modalType, setModalType } = useAppContext();
  const setModalType = useModal((state) => state.setModalType);
  const dispatch = useProject((state) => state.dispatch);
  const modalType = useModal((state) => state.modalType);

  const mode = modalType as Mode;
   console.log("modal render", modalType, project, task);
  const initial = useMemo(() => {
    return {
      title: project?.title ?? "",
      description: project?.description ?? "",
      date: project?.date ?? "",
      text: task?.text ?? "",
    };
  }, [project, task]);

  const [form, setForm] = useState(initial);

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const close = () => setModalType("none");

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "addProject") {
      dispatch({
        type: "ADD_PROJECT",
        payload: {
          title: form.title,
          description: form.description,
          date: form.date,
          tasks: [],
        },
      });
    }

    if (mode === "editProject" && project) {
      dispatch({
        type: "EDIT_PROJECT",
        payload: {
          projectId: project.id,
          title: form.title,
          description: form.description,
          date: form.date,
        },
      });
    }

    if (mode === "editTask" && project && task) {
      dispatch({
        type: "EDIT_TASK",
        payload: {
          projectId: project.id,
          taskId: task.id,
          text: form.text,
          description: form.description,
        },
      });
    }

    close();
  };

  if (mode === "none") return null;

  if (mode === "editProject" && !project) return null;
  if (mode === "editTask" && (!project || !task)) return null;

  const isTask = mode === "editTask";
  const isProject = mode !== "editTask";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded-xl shadow-xl flex flex-col gap-3 w-full max-w-md"
      >
        <h2 className="font-bold text-lg">
          {mode === "addProject"
            ? "New Project"
            : mode === "editProject"
              ? "Edit Project"
              : "Edit Task"}
        </h2>
        {isProject && (
          <>
            <input
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="Title"
              className="border p-2 rounded"
              required
            />

            <input
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Description"
              className="border p-2 rounded"
              required
            />

            <input
              name="date"
              type="date"
              value={form.date}
              onChange={onChange}
              className="border p-2 rounded"
              required
            />
          </>
        )}

        {isTask && (
          <>
            <input
              name="text"
              value={form.text}
              onChange={onChange}
              placeholder="Task"
              className="border p-2 rounded"
              required
            />

            <input
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Description"
              className="border p-2 rounded"
            />
          </>
        )}

        <div className="flex justify-end gap-2 mt-2">
          <button type="button" onClick={close}>
            Cancel
          </button>

          <button className="bg-stone-900 text-white px-4 py-2 rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default Modal;
 