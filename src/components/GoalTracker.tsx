import { useState } from "react";

export default function GoalTracker({ latestWeight }: { latestWeight?: number }) {
  const [target, setTarget] = useState("");
  const goal = Number(target);
  const diff = latestWeight !== undefined && goal > 0 ? latestWeight - goal : null;

  let message = "Save an entry and set a target to see the difference.";
  if (diff !== null) {
    if (Math.abs(diff) < 0.05) message = "You are at your target.";
    else message = `${Math.abs(diff).toFixed(1)} kg ${diff > 0 ? "above" : "below"} your target.`;
  }

  return (
    <section className="card">
      <label>Target weight (kg)
        <input type="number" min="0" step="any" value={target} onChange={(e) => setTarget(e.target.value)} />
      </label>
      <p>{message}</p>
    </section>
  );
}
