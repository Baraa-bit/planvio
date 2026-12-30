import { getUsers } from "@/src/repositories/user";

export default async function Home() {
  const users = await getUsers();
  return (
    <div>
      {users.map((u) => (
        <div>
          <div>name: {u.userName}</div>
          <div>email: {u.email}</div>
          <div>id: {u.id}</div>
          <div>======================</div>
        </div>
      ))}
    </div>
  );
}
