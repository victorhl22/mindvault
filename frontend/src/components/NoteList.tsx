// frontend/src/components/NoteList.tsx
import type { Note } from '../types';
import NoteCard from './NoteCard';

interface NoteListProps {
  notes: Note[];
  onDelete?: (id: number) => void;
}

function NoteList({ notes, onDelete }: NoteListProps) {
  return (
    <section aria-label="Llista de notes">
      {notes.length === 0 ? (
        <p>Encara no tens cap nota</p>
      ) : (
        notes.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={onDelete} />
        ))
      )}
    </section>
  );
}

export default NoteList;