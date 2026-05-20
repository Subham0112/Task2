"use client";

import { useState } from "react";

const PostPerPage = 5;

export default function PostList({ posts }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(posts.length / PostPerPage);
  const start = (currentPage - 1) * PostPerPage;
  const currentPosts = posts.slice(start, start + PostPerPage);

  return (
    <div>
      {/* Posts */}
      <div className="flex flex-col gap-4">
        {currentPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            
            <h3 className="text-sm font-semibold text-gray-900 capitalize mb-2">{post.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{post.body}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-8">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-xs font-semibold border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-8 h-8 text-xs font-semibold rounded-lg transition-colors ${
              currentPage === page
                ? "bg-gray-900 text-white"
                : "border border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-xs font-semibold border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Next →
        </button>
      </div>

      <p className="text-center text-xs text-gray-400 mt-3">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
}