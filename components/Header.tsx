import Link from "next/link";
import "../styles/header.css";

const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">AI Interview</h1>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/create-interview">Create</Link>
      </nav>
    </header>
  );
};

export default Header;