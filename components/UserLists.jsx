"use client";

import Link from "next/link";
import React from "react";
import { useState } from "react";

export default function UserLists({ users }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query)
    );
  });

  return (
    <div className="h-full w-full">
      <div className="mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search users by name or username"
          className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <h1 className="text-lg font-bold">No users found</h1>
      ) : (
        <div className="grid items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 px-7">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className=" bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-1 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <p className="text-sm font-semibold text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-400 font-mono">@{user.username}</p>
              <p className="text-xs text-gray-500 font-mono truncate"><b>email:</b> {user.email}</p>
              <p className="text-xs text-gray-500 font-mono truncate"><b>company:</b> {user.company.name}</p>

              <hr className="my-3 border-gray-100" />
              <Link href={`/user/${user.id}`}>
                <button className="w-full py-2 text-xs font-semibold text-gray-900 border border-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-150">
                  View Posts
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}