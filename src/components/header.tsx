import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Delete from "./delete";
import type { Task, FilterType } from "../types/task";
import {
  deleteTask,
  toggleTaskStatus,
  deleteManyTasks,
} from "../functions/logic";
import emptyImage from "../assets/empty.png";

interface HeaderProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function Header({ tasks, setTasks }: HeaderProps) {
  const navigate = useNavigate();

  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [taskToDelete, setTaskToDelete] = useState<string>("");

  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const toggleDeleteModal = () => setDeleteModal(!deleteModal);

  const handleDelete = () => {
    if (isSelectMode) {
      setTasks(deleteManyTasks(tasks, selectedTasks));
      setSelectedTasks([]);
      setIsSelectMode(false);
    } else {
      setTasks(deleteTask(tasks, taskToDelete));
    }
    toggleDeleteModal();
  };

  const handleToggle = (id: string) => {
    setTasks(toggleTaskStatus(tasks, id));
  };

  const handleSelect = (id: string) => {
    setSelectedTasks((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  };

  const triggerMassDelete = () => {
    if (selectedTasks.length > 0) {
      setDeleteModal(true);
    }
  };

  const filteredTasks = tasks
    .filter(
      (task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .filter((task) => {
      if (filter === "complete") return task.completed;
      if (filter === "incomplete") return !task.completed;
      return true;
    });

  return (
    <div className="flex-cont">
      <div className="main">
        <h1 className="site-name">TODO LIST</h1>

        <div className="controls-row">
          <div className="search-component">
            <input
              type="text"
              placeholder="Search note.."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#6C63FF"
            >
              <path d="M19.6,21l-6.3-6.3q-0.75,0.6-1.72,0.95T9.5,16q-2.72,0-4.61-1.89Q3,12.23 3,9.5Q3,6.77 4.89,4.89T9.5,3t4.61,1.89T16,9.5q0,1.1-0.35,2.07T14.7,13.3L21,19.6L19.6,21ZM9.5,14q1.88,0 3.19-1.31T14,9.5T12.69,6.31T9.5,5T6.31,6.31T5,9.5t1.31,3.19T9.5,14Z" />
            </svg>
          </div>

          <div className="select-wrapper">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterType)}
            >
              <option value="all">All</option>
              <option value="complete">Complete</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>

          <button className="theme-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#ffffff"
            >
              <path d="M12.1,22Q10,22 8.16,21.2q-1.84-0.8-3.2-2.16T2.8,15.84T2,11.9Q2,8.25 4.33,5.46T10.25,2Q9.8,4.47 10.53,6.84t2.5,4.14t4.14,2.5T22,13.75q-0.65,3.6-3.45,5.93T12.1,22Zm0-2q2.2,0 4.07-1.1t2.95-3.02q-2.15-0.2-4.07-1.09T11.6,12.38T9.18,8.92T8.1,4.85Q6.18,5.93 5.09,7.81T4,11.9q0,3.38 2.36,5.74T12.1,20Zm-0.5-7.63Z" />
            </svg>
          </button>
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: "650px",
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <button
            className="select-mode-btn"
            onClick={() => {
              setIsSelectMode(!isSelectMode);
              setSelectedTasks([]);
            }}
          >
            {isSelectMode ? "Cancel Select" : "Select Mode"}
          </button>

          {isSelectMode && (
            <button
              className="mass-delete-btn"
              onClick={triggerMassDelete}
              disabled={selectedTasks.length === 0}
            >
              Delete Selected ({selectedTasks.length})
            </button>
          )}
        </div>

        <div className="list-components">
          {filteredTasks.map((task) => (
            <div key={task.id}>
              <div className="list-item">
                <div className="list-item-left">
                  {isSelectMode ? (
                    <input
                      type="checkbox"
                      className="checkbox-list"
                      checked={selectedTasks.includes(task.id)}
                      onChange={() => handleSelect(task.id)}
                    />
                  ) : (
                    <input
                      type="checkbox"
                      className="checkbox-list"
                      checked={task.completed}
                      onChange={() => handleToggle(task.id)}
                    />
                  )}

                  <label
                    className={`note-label ${task.completed ? "completed" : ""}`}
                    onClick={() =>
                      !isSelectMode && navigate(`/view/${task.id}`)
                    }
                  >
                    {task.title}
                  </label>
                </div>
                <div className="list-item-right">
                  <i
                    className="material-icons"
                    onClick={() => navigate(`/edit/${task.id}`)}
                  >
                    edit
                  </i>
                  <i
                    className="material-icons"
                    onClick={() => {
                      setTaskToDelete(task.id);
                      setIsSelectMode(false);
                      toggleDeleteModal();
                    }}
                  >
                    delete
                  </i>
                </div>
              </div>
              <hr className="divider" />
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <div className="empty-state">
              <img src={emptyImage} alt="Empty" />
              <h3>Empty...</h3>
            </div>
          )}
        </div>

        <div className="add-btn">
          <button className="modal-add-button" onClick={() => navigate("/new")}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 29 29"
              height="29px"
              width="29px"
              fill="#ffffff"
            >
              <path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z" />
            </svg>
          </button>
        </div>

        <Delete
          deleteModal={deleteModal}
          toggleDeleteModal={toggleDeleteModal}
          onConfirmDelete={handleDelete}
        />
      </div>
    </div>
  );
}
