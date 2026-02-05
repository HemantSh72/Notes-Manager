import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [view, setView] = useState("all"); // all | favorites | trash

  const activeNote = notes.find((n) => n.id === activeNoteId);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const newNote = {
      id: Date.now(),
      title: "",
      content: "",
      updatedAt: "Just now",
      isFavorite: false,
      isTrashed: false,
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setView("all");
  };

  const updateNote = (updated) => {
    const isTitleEmpty = !updated.title.trim();
    const isContentEmpty =
      !updated.content || updated.content.replace(/<[^>]*>/g, "").trim() === "";

    // ❌ Do not save empty notes
    if (isTitleEmpty && isContentEmpty) {
      // remove the empty note completely
      setNotes(notes.filter((n) => n.id !== updated.id));
      setActiveNoteId(null);
      return;
    }

    // ✅ Save valid note
    setNotes(notes.map((n) => (n.id === updated.id ? updated : n)));

    setActiveNoteId(null);
  };

  const toggleFavorite = (id) => {
    setNotes(
      notes.map((n) => (n.id === id ? { ...n, isFavorite: !n.isFavorite } : n))
    );
  };

  const deleteNote = (id) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, isTrashed: true } : n)));
    setActiveNoteId(null);
  };

  const deleteForever = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
    setActiveNoteId(null);
  };

  const filteredNotes = notes.filter((n) => {
    if (view === "favorites") return n.isFavorite && !n.isTrashed;
    if (view === "trash") return n.isTrashed;
    return !n.isTrashed;
  });

  return (
    <div className="h-screen bg-slate-50">
      <Navbar />

      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar
          onNewNote={createNote}
          onChangeView={setView}
          activeView={view}
        />

        <main className="flex flex-1 overflow-hidden">
          <NotesList
            notes={filteredNotes}
            activeNoteId={activeNoteId}
            onSelect={setActiveNoteId}
            onToggleFavorite={toggleFavorite}
          />

          <NoteEditor
            note={activeNote}
            onSave={updateNote}
            onDelete={view === "trash" ? deleteForever : deleteNote}
            isTrashView={view === "trash"}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
