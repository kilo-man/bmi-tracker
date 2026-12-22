import type { Entry } from "../types";
import EntryRow from "./EntryRow";

type Props = { entries: Entry[]; onDelete: (id: string) => void };

export default function EntryList({ entries, onDelete }: Props) {
  if (entries.length === 0) return <p className="mute">No saved entries yet. Enter your height and weight, then press Save.</p>;
  return (
    <ul>
      {entries.map((entry) => (
        <EntryRow key={entry.id} entry={entry} onDelete={onDelete} />
      ))}
    </ul>
  );
}
