"use server";

import { prisma } from "@/lib/db";



export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    throw new Error("title and content are required");
  }

  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
      },
    });

    return post;
  } catch (error) {
    console.log(error);
  }
}

export async function getAllPost() {
  const post = await prisma.post.findMany({
    orderBy: {
      updatedAt: "desc",
    },
  });

  return post;
}

export async function getPostById(id: string) {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
  });

  return post;
}

export async function deletePostById(id: string) {
  await prisma.post.delete({
    where: {
      id: id,
    },
  });

  return { message: "post deleted successfully" };
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    throw new Error("title and content are required");
  }

  try {
    const updatedPost = await prisma.post.update({
      where: { id: id },
      data: { title, content },
    });

    return updatedPost;
  } catch (error) {
    console.log(error);
  }
}
