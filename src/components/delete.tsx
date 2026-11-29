import React from "react";
import "../styling/delete.css";

interface DeleteProps {
  deleteModal: boolean;
  toggleDeleteModal: () => void;
  onConfirmDelete: () => void;
}

export default function Delete({
  deleteModal,
  toggleDeleteModal,
  onConfirmDelete,
}: DeleteProps) {
  if (!deleteModal) return null;

  return (
    <div id="modal-delete" className="modal-container">
      <div className="overlay"></div>
      <div className="modal-delete-content">
        <h2>Delete Confirmation</h2>
        <p className="confirmation-message">
          Are you sure you want to delete this task?
        </p>
        <div className="button-container">
          <button
            type="button"
            className="delete-button"
            onClick={onConfirmDelete}
          >
            Delete
          </button>
          <button
            type="button"
            className="cancel-button"
            onClick={toggleDeleteModal}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
