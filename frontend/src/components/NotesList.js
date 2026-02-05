const NotesList = ({ notes, activeNoteId, onSelect, onToggleFavorite }) => {
  return (
    <section className="w-[380px] border-r border-slate-200 bg-slate-50/50 flex flex-col">
      <div className="p-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center justify-between">
          Your Collection
          <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">{notes.length}</span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {notes.map((note) => (
          <div
            key={note.id}
            onClick={() => onSelect(note.id)}
            className={`group relative p-5 rounded-2xl cursor-pointer transition-all duration-200 border ${
              note.id === activeNoteId
                ? "bg-white border-indigo-200 shadow-xl shadow-indigo-100/50 translate-x-1"
                : "bg-transparent border-transparent hover:bg-white hover:border-slate-200 hover:shadow-md"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className={`font-bold text-base truncate pr-4 ${note.id === activeNoteId ? "text-indigo-600" : "text-slate-800"}`}>
                {note.title || "Untitled"}
              </h4>
              <button 
                onClick={(e) => { e.stopPropagation(); onToggleFavorite(note.id); }}
                className={`transition-colors ${note.isFavorite ? "text-amber-400" : "text-slate-300 opacity-0 group-hover:opacity-100"}`}
              >
                ★
              </button>
            </div>
            <p className="text-sm text-slate-500 line-clamp-2 leading-snug" 
               dangerouslySetInnerHTML={{ __html: note.content || "No additional content..." }} />
            <div className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex justify-between">
              <span>{note.updatedAt}</span>
              {note.id === activeNoteId && <span className="text-indigo-500">Currently Editing</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default NotesList;
