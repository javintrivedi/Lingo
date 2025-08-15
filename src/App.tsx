import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">
          🚀 Vite + React + Tailwind
        </h1>
        <p className="text-gray-500 text-center mb-8">
          This is your fresh setup. Start building something amazing.
        </p>

        <div className="flex flex-col items-center gap-4">
          <span className="text-lg font-medium">
            Current count:{" "}
            <span className="text-blue-600 font-bold">{count}</span>
          </span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="px-5 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 active:scale-95 transition duration-150"
          >
            Increment
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 active:scale-95 transition duration-150"
          >
            Reset
          </button>
        </div>
      </div>
    </main>
  );
}
