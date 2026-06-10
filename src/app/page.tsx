import { createUser, getAllUser } from "@/action/action";

export default async function Home() {
  const allUsers = await getAllUser();

  return (
    <>
      <form action={createUser}>
        <input type="text" name="name" placeholder="Enter name" required />

        <input type="email" name="email" placeholder="Enter email" required />

        <button type="submit">Create User</button>
      </form>

      <div>
        {allUsers.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <h2>{user.email}</h2>
          </div>
        ))}
      </div>
    </>
  );
}
