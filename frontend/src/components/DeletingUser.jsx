import React from "react";
import { buttonClasses, updatingClasses } from "../css/htmlClasses";

export default function DeletingUser({ user, onCancel, onDelete }) {
  return (
    <div
      className={
        updatingClasses.join(" ") + " flex justify-center items-center"
      }
    >
      <div className="flex flex-col gap-6 items-center justify-center bg-white rounded-4xl border-9 border-black w-100 h-100">
        <h3>Delete {user.first_name}?</h3>
        <div className="flex justify-around w-full">
          <button
            onClick={() => onCancel()}
            aria-description="cancel"
            className={buttonClasses.join(" ")}
          >
            Cancel
          </button>
          <button
            aria-description="delete"
            className={buttonClasses.join(" ") + " bg-red-800 hover:bg-red-700"}
            onClick={() => onDelete()}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
