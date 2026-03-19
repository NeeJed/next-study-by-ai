import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  if (!id) {
    return NextResponse.json(
      { error: "ID обязательный параметр" },
      { status: 400 }
    );
  }
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (!response.ok) {
      return NextResponse.json(
        { error: `Пост не найден: ${response.statusText}` },
        { status: response.status }
      );
    }
    const post = await response.json();
    console.log("Запрошенный пост:", post); // Лог данных, а не Response
    return NextResponse.json({ data: post });
  } catch (error) {
    console.error("Ошибка в API Route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
