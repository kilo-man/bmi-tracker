import { useState } from "react";
import type { Entry } from "./types";
import BmiForm from "./components/BmiForm";
import EntryList from "./components/EntryList";
import GoalTracker from "./components/GoalTracker";

export default function App() {
  const [entries, setEntries] = useState<Entry[]>([]);

  function addEntry(entry: Entry) {
    setEntries((previous) => [entry, ...previous]);
  }
  function deleteEntry(id: string) {
    setEntries((previous) => previous.filter((e) => e.id !== id));
  }

  return (
    <main>
    <header className="app-header">
      <img src={`${import.meta.env.BASE_URL}bmi.jpg`} alt="BMI Tracker Logo" width={64} height={64} />
      <h1>BMI Tracker</h1>
    </header>
      <BmiForm onSave={addEntry} />
      <GoalTracker latestWeight={entries[0]?.weightKg} />
      <EntryList entries={entries} onDelete={deleteEntry} />
      <small>BMI is a general screening number, not a medical diagnosis.</small>
    </main>
  );
}
