import "../styling/modals.css";
import React, { useState } from "react";
import type { Task } from "../types/task";

interface ModalProps {
  modal: boolean;
  toggleModal: () => void;
  onSave: (title: string, description: string, date: string) => void;
  initialData: Task | null;
  isViewMode?: boolean;
}

export default function Modal({
  modal,
  toggleModal,
  onSave,
  initialData,
  isViewMode = false,
}: ModalProps) {
  const [title, setTitle] = useState(initialData ? initialData.title : "");
  const [description, setDescription] = useState(
    initialData ? initialData.description : "",
  );
  const [date, setDate] = useState(initialData ? initialData.date : "");

  if (!modal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isViewMode) return;
    if (!title.trim()) return;

    onSave(title, description, date);
    setTitle("");
    setDescription("");
    setDate("");
  };

  return (
    <div className="modal">
      <div onClick={toggleModal} className="overlay"></div>
      <div className="modal-content">
        <h2>
          {isViewMode ? "View Task" : initialData ? "Edit Task" : "New Task"}
        </h2>
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            readOnly={isViewMode}
            required
          />

          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            readOnly={isViewMode}
          />

          <label>Due date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            readOnly={isViewMode}
          />

          {!isViewMode && (
            <div className="modal-buttons">
              <button
                type="button"
                className="cancel-btn"
                onClick={toggleModal}
              >
                CANCEL
              </button>
              <button type="submit" className="apply-btn">
                APPLY
              </button>
            </div>
          )}
        </form>

        <button
          className="close-modal"
          type="button"
          aria-label="Close"
          onClick={toggleModal}
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
    </div>
  );
}
