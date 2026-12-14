"use client";
import { useState } from "react";
import Welcome from "./components/Welcome";
import TaskComposer from "./components/TaskComposer";
import TaskBoard from "./components/TaskBoard";

export default function Home() {
  const [refresh, setRefresh] = useState(0);

  return (
    <main className="app">
      <Welcome />
      <TaskComposer onAdded={() => setRefresh((r) => r + 1)} />
      <TaskBoard refreshKey={refresh} />
    </main>
  );
}
