import type { Entry } from "../types";

type Props = { entry: Entry; onDelete: (id: string) => void };

export default function EntryRow({ entry, onDelete }: Props) {
  return (
    <li className="card">
      <strong>BMI {entry.bmi.toFixed(1)}</strong>
      <p>{entry.heightCm} cm, {entry.weightKg} kg</p>
      <p><small>{new Date(entry.createdAt).toLocaleString()}</small></p>
      <button onClick={() => onDelete(entry.id)}>Delete</button>
    </li>
  );
}
