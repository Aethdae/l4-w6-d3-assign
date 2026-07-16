import React, { useState } from "react";
import { buttonClasses, textInputClasses } from "../css/htmlClasses";
import { USERS_URL } from "../constants";

export default function UserForm({ onFormSubmit }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("");

  return (
    <form
      onSubmit={(e) => onFormSubmit(e, firstName, lastName, role)}
      className="flex flex-col items-center gap-3 py-2 bg-gray-700 text-white"
    >
      <label className="flex gap-2">
        First Name
        <input
          className={textInputClasses.join(" ")}
          type="text"
          name="firstName"
          id="firstName"
          onChange={(e) => setFirstName(e.target.value)}
        ></input>
      </label>
      <label className="flex gap-2">
        Last Name
        <input
          className={textInputClasses.join(" ")}
          type="text"
          name="lastName"
          id="lastName"
          onChange={(e) => setLastName(e.target.value)}
        ></input>
      </label>
      <label className="flex gap-2">
        Role
        <input
          className={textInputClasses.join(" ")}
          type="text"
          name="role"
          id="role"
          onChange={(e) => setRole(e.target.value)}
        ></input>
      </label>
      <button className={buttonClasses.join(" ")}>Submit User</button>
    </form>
  );
}
