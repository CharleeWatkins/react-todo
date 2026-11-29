import { useNavigate } from "react-router-dom";
import Modal from "../components/modals";
import { createTask } from "../functions/logic";
import type { Task } from "../types/task";

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function AddPage({ tasks, setTasks }: Props) {
  const navigate = useNavigate();

  const handleSave = (title: string, desc: string, date: string) => {
    setTasks([...tasks, createTask(title, desc, date)]);
    navigate("/");
  };

  return (
    <Modal
      modal={true}
      toggleModal={() => navigate("/")}
      onSave={handleSave}
      initialData={null}
    />
  );
}
