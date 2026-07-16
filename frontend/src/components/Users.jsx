import React, { useState } from "react";
import UserCard from "./UserCard";

export default function Users({ users, getUsers, setUpdating, setDeleting }) {
  return (
    <div className="flex flex-col gap-2">
      {users?.map((user) => (
        <UserCard
          user={user}
          key={user.id}
          setDeleting={setDeleting}
          setUpdating={setUpdating}
        />
      ))}
    </div>
  );
}
