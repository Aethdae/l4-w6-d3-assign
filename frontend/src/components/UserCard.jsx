import React from "react";
import { transitionClasses } from "../css/htmlClasses";

export default function UserCard({ user, setUpdating, setDeleting }) {
  return (
    <article className="flex flex-col items-center bg-gray-600 rounded-2xl border-3 p-2 border-gray-800">
      <h3>
        Name: {user.first_name} {user.last_name}
      </h3>
      <p>Role: {user.role}</p>
      <div className="flex gap-4">
        <button
          className={
            "p-2 cursor-pointer bg-red-800 text-white font-bold rounded-xl border-black border-3 hover:bg-red-700 " +
            transitionClasses.join(" ")
          }
          onClick={(e) => setDeleting(user)}
        >
          🗑️ Delete
        </button>
        <button
          className={
            "p-2 cursor-pointer bg-yellow-300 text-black font-bold rounded-xl border-black border-3 hover:bg-yellow-200 " +
            transitionClasses.join(" ")
          }
          onClick={(e) => setUpdating(user)}
        >
          ✏️ Edit
        </button>
      </div>
    </article>
  );
}
