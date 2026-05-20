import React from "react";
import AddPosts from "@/components/AddPosts";
import PostList from "@/components/UserPosts";

const page = async ({ params }) => {
  const { id } = await params;

  let posts = [];
  let error = null;

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
    if (!res.ok) throw new Error("Something went wrong");
    posts = await res.json();
  } catch (err) {
    error = err.message;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-40 text-sm text-red-400">
        Something went wrong
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">User Posts</h1>
      <p className="text-sm text-gray-400 mb-8">{posts.length} posts found</p>
      <AddPosts userId={id} />
      <div className="mt-4">
        <PostList posts={posts} />
      </div>
    </div>
  );
};

export default page;