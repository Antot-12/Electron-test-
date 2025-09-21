'use client'

export default function Home() {
  function handleClick() {
    alert("Hello from Electron! 🚀");
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black text-center">
      <h1 className="text-5xl font-bold neon-text mb-6">Dark Neon Electron</h1>
      <p className="text-lg text-cyan-300 mb-8">
        A Next.js app running inside Electron ✨
      </p>
      <button onClick={handleClick} className="neon-button">
        Click Me
      </button>
    </main>
  );
}
