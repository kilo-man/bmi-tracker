import { useState, type FormEvent } from "react";
import type { Entry } from "../types";

export default function BmiForm({ onSave }: { onSave: (entry: Entry) => void }) {
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const height = Number(heightCm);
  const weight = Number(weightKg);
  const heightInvalid = heightCm !== "" && (height < 50 || height > 250);
  const bmi = !heightInvalid && height > 0 && weight > 0 ? weight / (height / 100) ** 2 : null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (bmi === null || !Number.isFinite(bmi)) return;
    onSave({
      id: crypto.randomUUID(),
      heightCm: height,
      weightKg: weight,
      bmi,
      createdAt: new Date().toISOString(),
    });
    setWeightKg("");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>Height (cm)
        <input type="number" min="0" step="any" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
      </label>
      {heightInvalid && (
        <p role="alert" style={{ color : "crimson"}}>
         Enter height in centimeters, e.g. 183 
        </p>
      )}
      <label>Weight (kg)
        <input type="number" min="0" step="any" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
      </label>
      <p className="big">{bmi === null ? "–" : bmi.toFixed(1)}</p>
      <button disabled={bmi === null || !Number.isFinite(bmi)}>Save</button>
    </form>
  );
}
