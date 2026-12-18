// frontend/src/App.tsx
import { useState } from 'react';
import type { Note, Task } from './types';
import Header from './components/Header';
import NoteList from './components/NoteList';
import NoteStats from './components/NoteStats';
import TagFilter from './components/TagFilter';
import TaskToggle from './components/TaskToggle';
import { filterByTag, uniqueTags } from './utils/filter';

const initialNotes: Note[] = [
  {
    id: 1,
    title: 'Aprendre React',
    content: 'JSX, components i props',
    tag: 'frontend',
  },
  {
    id: 2,
    title: 'Recordar SQLModel',
    content: 'ORM per a FastAPI',
    tag: 'backend',
  },
  {
    id: 3,
    title: 'Estudiar UX',
    content: 'IPO, ISO 9241 i factors humans',
    tag: 'disseny',
  },
];

const sampleTasks: Task[] = [
  { id: 1, title: 'Repassar JSX', done: false },
  { id: 2, title: 'Instal·lar Vite', done: true },
];

function App() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  function addNote() {
    const newId =
      notes.length === 0 ? 1 : Math.max(...notes.map((note) => note.id)) + 1;
    const newNote: Note = {
      id: newId,
      title: 'Nota ' + newId,
      content: 'Contingut de prova',
      tag: 'general',
    };
    setNotes([...notes, newNote]);
  }

  function deleteNote(id: number) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <>
      <Header />
      <main>
        <button type="button" onClick={addNote}>
          Afegir nota
        </button>
        <TagFilter
          tags={uniqueTags(notes)}
          value={selectedTag}
          onChange={setSelectedTag}
        />
        <NoteList
          notes={filterByTag(notes, selectedTag)}
          onDelete={deleteNote}
        />
        <NoteStats notes={notes} />
        <TaskToggle tasks={sampleTasks} />
      </main>
    </>
  );
}

export default App;