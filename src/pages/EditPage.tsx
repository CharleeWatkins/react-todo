import { useNavigate, useParams } from "react-router-dom";
import Modal from "../components/modals";
import { updateTask } from "../functions/logic";
import type { Task } from "../types/task";

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function EditPage({ tasks, setTasks }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const task = tasks.find((t) => t.id === id) || null;

  const handleSave = (title: string, desc: string, date: string) => {
    if (task) {
      setTasks(updateTask(tasks, task.id, { title, description: desc, date }));
    }
    navigate("/");
  };

  if (!task) return <div>Task not found</div>;

  return (
    <Modal
      modal={true}
      toggleModal={() => navigate("/")}
      onSave={handleSave}
      initialData={task}
    />
  );
}
