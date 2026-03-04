import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const date = new Date("June 21, 2026");
  date.setDate(date.getDate() + count);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 gap-6">

      {/* Step Controller */}
      <p className="text-white font-bold text-lg">Step</p>
      <div className="flex items-center gap-6 px-10 py-6 rounded-2xl backdrop-blur-lg bg-white/20 shadow-2xl border border-white/30">
        <button
          className="w-14 h-14 text-2xl font-bold text-white bg-red-500 rounded-full hover:bg-red-600 active:scale-95 transition-all duration-200 shadow-lg"
          onClick={() => setStep((s) => (s > 1 ? s - 1 : 1))}
        >
          −
        </button>

        <p className="text-4xl font-extrabold text-white">
          {step}
        </p>

        <button
          className="w-14 h-14 text-2xl font-bold text-white bg-emerald-500 rounded-full hover:bg-emerald-600 active:scale-95 transition-all duration-200 shadow-lg"
          onClick={() => setStep((s) => s + 1)}
        >
          +
        </button>
      </div>

      {/* Count Controller */}
      <p className="text-white font-bold text-lg">Count</p>
      <div className="flex items-center gap-6 px-10 py-6 rounded-2xl backdrop-blur-lg bg-white/20 shadow-2xl border border-white/30">
        <button
          className="w-14 h-14 text-2xl font-bold text-white bg-red-500 rounded-full hover:bg-red-600 active:scale-95 transition-all duration-200 shadow-lg"
          onClick={() => setCount((c) => c - step)}
        >
          −
        </button>

        <p className="text-4xl font-extrabold text-white">
          {count}
        </p>

        <button
          className="w-14 h-14 text-2xl font-bold text-white bg-emerald-500 rounded-full hover:bg-emerald-600 active:scale-95 transition-all duration-200 shadow-lg"
          onClick={() => setCount((c) => c + step)}
        >
          +
        </button>
      </div>

      {/* Date Display */}
      <div className="text-white text-xl font-semibold">
        {count === 0
          ? "Today is "
          : count > 0
          ? `${count} days from today is `
          : `${Math.abs(count)} days ago was `}
        {date.toDateString()}
      </div>

    </div>
  );
}

export default App;