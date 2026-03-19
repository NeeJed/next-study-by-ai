import { customFetch } from "@/utils/customFetch";
import React from "react";

interface Post {
  userId: number;
  id: number;
  title: string;
  body?: string;
}

const getPost = async (id: string): Promise<{ data: Post }> => {
  const res = await customFetch(`/api/posts/${id}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch post: ${res.statusText}`);
  }
  const data = await res.json();
  return data.data || data;
};

interface PageProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: PageProps) => {
  let post: Post | null = null;
  let error: string | null = null;
  try {
    const { id } = await params;

    if (!id) {
      throw new Error("No post ID provided");
    }

    const res = await customFetch(`/api/posts/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
    }
    const { data } = await res.json();
    post = data as Post;
    console.log("Fetched post in page:", post, "ID:", id);
  } catch (err) {
    console.error("Error in page:", err);
    error = err instanceof Error ? err.message : "Failed to load post";
  }

  if (!post) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <p>{post.id}</p>
      <p>{post.title}</p>
      {post.body && <p>{post.body}</p>}
    </div>
  );
};

export default page;
