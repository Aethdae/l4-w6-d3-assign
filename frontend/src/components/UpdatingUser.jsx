import React, { useState } from "react";
import {
  buttonClasses,
  textInputClasses,
  updatingClasses,
} from "../css/htmlClasses";

export default function UpdatingUser({ user, onCancel, onSubmit }) {
  const [firstName, setFirstName] = useState(user.first_name);
  const [lastName, setLastName] = useState(user.last_name);
  const [role, setRole] = useState(user.role);
  return (
    <div
      className={
        updatingClasses.join(" ") + " flex justify-center items-center"
      }
    >
      <div className="flex flex-col gap-6 items-center justify-center bg-white rounded-4xl border-9 border-black w-100 h-100">
        <label className="flex gap-4">
          First Name
          <input
            className={textInputClasses.join(" ")}
            type="text"
            name="firstName"
            id="firstName"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
          ></input>
        </label>
        <label className="flex gap-4">
          Last Name
          <input
            className={textInputClasses.join(" ")}
            type="text"
            name="lastName"
            id="lastName"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
          ></input>
        </label>
        <label className="flex gap-4">
          Role
          <input
            className={textInputClasses.join(" ")}
            type="text"
            name="role"
            id="role"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
            }}
          ></input>
        </label>

        <div className="flex justify-around w-full">
          <button
            onClick={() => onCancel()}
            aria-description="cancel"
            className={buttonClasses.join(" ") + " bg-red-800 hover:bg-red-700"}
          >
            Cancel
          </button>
          <button
            aria-description="update"
            className={buttonClasses.join(" ")}
            onClick={(e) => {
              const newUser = {
                id: user.id,
                first_name: firstName,
                last_name: lastName,
                role: role,
              };
              onSubmit(e, newUser);
            }}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
