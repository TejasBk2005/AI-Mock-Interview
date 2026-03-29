import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="container">
        <h1>🤖 AI Mock Interview </h1>

        <div className="card">
          <a href="/create-interview">
            <button>Start Interview 🚀</button>
          </a>
        </div>
      </div>
    </>
  );
}
