import { useNavigate, useParams } from "react-router-dom";
import Modal from "../components/modals";
import type { Task } from "../types/task";

interface Props {
  tasks: Task[];
}

export default function ViewPage({ tasks }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const task = tasks.find((t) => t.id === id) || null;

  if (!task) return <div>Task not found</div>;

  return (
    <Modal
      modal={true}
      toggleModal={() => navigate("/")}
      onSave={() => {}}
      initialData={task}
      isViewMode={true}
    />
  );
}
