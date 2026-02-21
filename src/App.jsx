import { useState } from "react";
import Register from "./components/Register";
import Members from "./components/Members";

export default function App() {
  const [tab, setTab] = useState("register");

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-4xl p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">ระบบสมัครเข้าชมรม</h1>
          <p className="text-sm text-zinc-600">
            Starter Project สำหรับ Part 2
          </p>
        </header>

        <div className="mb-6 flex gap-2">
          <button
            className={`rounded-lg px-4 py-2 text-sm ${
              tab === "register"
                ? "bg-zinc-900 text-white"
                : "bg-white ring-1 ring-zinc-200"
            }`}
            onClick={() => setTab("register")}
          >
            สมัครเข้าชมรม
          </button>

          <button
            className={`rounded-lg px-4 py-2 text-sm ${
              tab === "members"
                ? "bg-zinc-900 text-white"
                : "bg-white ring-1 ring-zinc-200"
            }`}
            onClick={() => setTab("members")}
          >
            รายชื่อสมาชิก
          </button>
        </div>

        {tab === "register" && <Register />}
        {tab === "members" && <Members />}
      </div>
    </div>
  );
}