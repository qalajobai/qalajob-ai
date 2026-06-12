"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

interface UserData {
  id: string;
  uid?: string;
  name?: string;
  email?: string;
  role?: string;
  subscription?: string;
  emailVerified?: boolean;
createdAt?: any;
isBanned?: boolean;
}

export default function AdminUsersPage() {
  const [users, setUsers] =
    useState<UserData[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [roleFilter, setRoleFilter] =
    useState("all");

    const [selectedUser, setSelectedUser] =
  useState<UserData | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const snap = await getDocs(
        collection(db, "users")
      );

      const data = snap.docs.map(
        (docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })
      ) as UserData[];

      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (
    userId: string
  ) => {
    const confirmed =
      window.confirm(
        "Delete this user?"
      );

    if (!confirmed) return;

    try {
      await deleteDoc(
        doc(db, "users", userId)
      );

      setUsers((prev) =>
        prev.filter(
          (user) =>
            user.id !== userId
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const toggleBanUser = async (
  userId: string,
  currentStatus: boolean
) => {
  try {

    await updateDoc(
      doc(db, "users", userId),
      {
        isBanned: !currentStatus,
      }
    );

    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId
          ? {
              ...user,
              isBanned: !currentStatus,
            }
          : user
      )
    );

  } catch (error) {
    console.error(error);
  }
};

  const filteredUsers =
    users.filter((user) => {
      const matchesSearch =
        user.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesRole =
        roleFilter === "all"
          ? true
          : user.role === roleFilter;

      return (
        matchesSearch &&
        matchesRole
      );
    });

  if (loading) {
    return (
      <div className="p-10 text-white">
        Loading users...
      </div>
    );

    
  }

  return (
    <div className="p-10 text-white">

      <h1 className="text-5xl font-black">
        Users Management
      </h1>

      <p className="text-white/50 mt-2">
        Total Users: {users.length}
      </p>

      <div className="flex gap-4 mt-8">

        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          className="
            bg-white/5
            border
            border-white/10
            rounded-xl
            px-4
            py-3
            text-white
            w-80
            outline-none
          "
        />

        <select
          value={roleFilter}
          onChange={(e) =>
            setRoleFilter(
              e.target.value
            )
          }
          className="
            bg-white/5
            border
            border-white/10
            rounded-xl
            px-4
            py-3
            text-white
          "
        >
          <option value="all">
            All Roles
          </option>

          <option value="student">
            Students
          </option>

          <option value="employer">
            Employers
          </option>

        </select>

      </div>

      <div className="mt-10 rounded-3xl overflow-hidden border border-white/10">

        <table className="w-full">

          <thead className="bg-white/5">

            <tr>

              <th className="text-left p-5">
                Name
              </th>

              <th className="text-left p-5">
                Email
              </th>

              <th className="text-left p-5">
                Role
              </th>

              <th className="text-left p-5">
                Plan
              </th>

              <th className="text-left p-5">
  Registered
</th>

              <th className="text-left p-5">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredUsers.map(
              (user) => (

                <tr
                  key={user.id}
                  className="
                    border-t
                    border-white/10
                    hover:bg-white/5
                  "
                >

                  <td className="p-5">
                    {user.name ||
                      "No Name"}
                  </td>

                  <td className="p-5">
                    {user.email}
                  </td>

                  <td className="p-5">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        user.role ===
                        "employer"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-cyan-500/20 text-cyan-400"
                      }`}
                    >
                      {user.role}
                    </span>

                  </td>

                  <td className="p-5">
                    {user.subscription ||
                      "free"}
                  </td>

                  {user.isBanned && (
  <div className="mt-2">

    <span className="
      bg-red-500/20
      text-red-400
      px-2
      py-1
      rounded-lg
      text-xs
    ">
      BANNED
    </span>

  </div>
)}

<td className="p-5">

  {user.createdAt?.seconds
    ? new Date(
        user.createdAt.seconds * 1000
      ).toLocaleDateString()
    : "N/A"}

</td>

                 <td className="p-5">

  <div className="flex gap-2">

    <button
      onClick={() =>
        setSelectedUser(user)
      }
      className="
        bg-cyan-500
        hover:bg-cyan-600
        px-4
        py-2
        rounded-xl
        font-medium
      "
    >
      View
    </button>

<button
  onClick={() =>
    toggleBanUser(
      user.id,
      user.isBanned || false
    )
  }
  className={`
    px-4
    py-2
    rounded-xl
    font-medium
    ${
      user.isBanned
        ? "bg-green-500 hover:bg-green-600"
        : "bg-yellow-500 hover:bg-yellow-600"
    }
  `}
>
  {user.isBanned
    ? "Unban"
    : "Ban"}
</button>

    <button
      onClick={() =>
        deleteUser(user.id)
      }
      className="
        bg-red-500
        hover:bg-red-600
        px-4
        py-2
        rounded-xl
        font-medium
      "
    >
      Delete
    </button>

  </div>

</td>

                </tr>
              )
            )}

          </tbody>

        </table>

</div>

{selectedUser && (

  <div className="
    fixed
    inset-0
    bg-black/70
    flex
    items-center
    justify-center
    z-50
  ">

    <div className="
      bg-[#07101f]
      border
      border-white/10
      rounded-3xl
      p-8
      w-[600px]
      max-w-[95%]
    ">

      <div className="
        flex
        items-center
        justify-between
      ">

        <h2 className="
          text-3xl
          font-black
        ">
          User Details
        </h2>

        <button
          onClick={() =>
            setSelectedUser(null)
          }
          className="
            text-white/50
            hover:text-white
            text-2xl
          "
        >
          ✕
        </button>

      </div>

      <div className="
        mt-8
        space-y-4
      ">

        <p>
          <strong>Name:</strong>{" "}
          {selectedUser.name}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {selectedUser.email}
        </p>

        <p>
          <strong>Role:</strong>{" "}
          {selectedUser.role}
        </p>

        <p>
          <strong>Subscription:</strong>{" "}
          {selectedUser.subscription}
        </p>

        <p>
          <strong>UID:</strong>{" "}
          {selectedUser.uid}
        </p>

        <p>
  <strong>Email Verified:</strong>{" "}
  {selectedUser.emailVerified
    ? "Yes"
    : "No"}
</p>

      </div>

    </div>

  </div>

)}

</div>
);

}