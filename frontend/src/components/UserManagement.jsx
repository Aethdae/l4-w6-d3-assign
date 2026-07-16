import React, { useEffect, useState } from "react";
import { USERS_URL } from "../constants";
import UpdatingUser from "./UpdatingUser";
import DeletingUser from "./DeletingUser";
import Header from "./Header";
import UserForm from "./UserForm";
import Users from "./Users";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [updating, setUpdating] = useState(null);
  const [deleting, setDeleting] = useState(null);

  async function handleUpdateUser(e, user) {
    try {
      const res = await fetch(USERS_URL + `/${user.id}`, {
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
        body: JSON.stringify(user),
      });
      if (!res.ok) {
        throw new Error("Error updating ", user, ".");
      }
      const data = await res.json();
      setUpdating(null);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(user) {
    try {
      const res = await fetch(USERS_URL + `/${user.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Error deleting ", user, ".");
      }
      const data = await res.json();
      setDeleting(null);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async function addUserFormSubmit(e, firstName, lastName, role) {
    e.preventDefault();
    try {
      let user;
      role
        ? (user = { first_name: firstName, last_name: lastName, role: role })
        : (user = { first_name: firstName, last_name: lastName });

      const res = await fetch(USERS_URL, {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
        method: "POST",
      });
      if (!res.ok) {
        throw new Error("Unable to add user!");
      }
      const data = await res.json();
      console.log("added user");
      getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async function getUsers() {
    try {
      const res = await fetch(USERS_URL);
      if (!res.ok) {
        throw new Error("Failed to fetch.");
      }
      const { users } = await res.json();
      setUsers(users);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getUsers();
  }, []);
  return (
    <main>
      <Header />
      <UserForm onFormSubmit={addUserFormSubmit} />
      <Users
        users={users}
        getUsers={getUsers}
        setDeleting={setDeleting}
        setUpdating={setUpdating}
      />
      {updating && (
        <UpdatingUser
          user={updating}
          onCancel={() => setUpdating(null)}
          onSubmit={(e, user) => handleUpdateUser(e, user)}
        />
      )}
      {deleting && (
        <DeletingUser
          user={deleting}
          onCancel={() => setDeleting(null)}
          onDelete={() => {
            handleDelete(deleting);
          }}
        />
      )}
    </main>
  );
}
