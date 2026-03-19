import React from "react";
import Link from "next/link";
import { customFetch } from "@/utils/customFetch";

const PostLink = ({ post }: any) => {
  return (
    <li key={post.id}>
      <Link key={post.id} href={`/posts/${post.id}`}>
        {post.title}
      </Link>
    </li>
  );
};

const getPosts = async () => {
  const res = await customFetch("/api/posts");
  return res.json();
};

const page = async () => {
  const time = new Date();
  const { data: posts } = await getPosts();
  return (
    <div>
      {time.toISOString()}
      <h1>Посты</h1>
      <ul className="flex flex-col gap-1 mt-2">
        {posts &&
          Array.isArray(posts) &&
          posts.map((post: any) => <PostLink post={post} key={post.id} />)}
      </ul>
    </div>
  );
};

export default page;
