import { NextResponse } from "next/server";

export async function GET() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const posts = await response.json();
  return NextResponse.json({ data: posts });
}
