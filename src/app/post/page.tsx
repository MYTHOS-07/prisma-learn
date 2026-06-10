import {
  createPost,
  deletePostById,
  getAllPost,
  updatePost,
} from "@/action/post-actions";
import { prisma } from "@/lib/db";

export default async function Home() {
  const posts = await getAllPost();

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl bg-white p-6 shadow">
          <h1 className="mb-6 text-2xl font-bold">Create User</h1>

          <form action={createPost} className="space-y-4">
            <input
              name="title"
              placeholder="title"
              required
              className="w-full rounded border p-3"
            />

            <input
              name="content"
              type="content"
              placeholder="content"
              required
              className="w-full rounded border p-3"
            />

            <button
              type="submit"
              className="rounded bg-black px-5 py-3 text-white"
            >
              Create User
            </button>
          </form>
        </div>

        <div className="mt-8 space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="rounded-xl bg-white p-5 shadow">
              <h3 className="font-semibold">{post.title}</h3>

              <p className="text-gray-500">{post.content}</p>

              <div className="mt-4 flex gap-3">
                <form action={deletePostById.bind(null, post.id)}>
                  <input type="hidden" name="id" value={post.id} />

                  <button className="rounded bg-red-500 px-4 py-2 text-white">
                    Delete
                  </button>
                </form>

                <form action={updatePost.bind(null, post.id)}>
                  <input
                    type="text"
                    name="title"
                    placeholder="New name"
                    className="rounded border px-3 py-2"
                  />
                  <input
                    type="text"
                    name="content"
                    placeholder="New content"
                    className="rounded border px-3 py-2"
                  />

                  <button className="ml-2 rounded bg-blue-500 px-4 py-2 text-white">
                    Update
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
