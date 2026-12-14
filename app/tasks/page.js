import TaskBoard from "../components/TaskBoard";

export default function TasksPage() {
  return (
    <main className="app">
      <header className="page-head">
        <h1>
          My <span>Tasks</span>
        </h1>
        <p>Everything on your board — filter it, edit it, crush it.</p>
      </header>
      <TaskBoard />
    </main>
  );
}
