import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>Welcome to Planvio</div>
      <div>Project Management Website</div>
      <Link href="/login">login</Link>
      <div>-------------</div>
      <Link href="/register">register</Link>
    </>
  );
}
