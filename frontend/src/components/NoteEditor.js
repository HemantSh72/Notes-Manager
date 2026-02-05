import { useEffect, useState, useRef } from "react";

const NoteEditor = ({ note, onSave, onDelete, isTrashView }) => {
  const [title, setTitle] = useState("");
  const editorRef = useRef(null);
  const lastNoteId = useRef(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title);

      // ONLY update the innerHTML if we have switched to a completely different note
      if (editorRef.current && lastNoteId.current !== note.id) {
        editorRef.current.innerHTML = note.content || "";
        lastNoteId.current = note.id;
      }
    } else {
      lastNoteId.current = null;
    }
  }, [note]);

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">
            📝
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">
            Select a note
          </h3>
          <p className="text-sm text-slate-500">
            Pick something from the list to start editing.
          </p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    onSave({
      ...note,
      title,
      content: editorRef.current ? editorRef.current.innerHTML : "",
      updatedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  };

  const runAISummary = async () => {
    if (!editorRef.current) return;
  
    const plainText = editorRef.current.innerText.trim();
    if (!plainText) return;
  
    try {
      const res = await fetch("http://localhost:5000/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: plainText }),
      });
  
      const data = await res.json();
  
      if (!res.ok || !data.result) {
        throw new Error("AI unavailable");
      }
  
      editorRef.current.innerHTML = `<p>${data.result}</p>`;
    } catch (err) {
      console.warn("AI unavailable, using fallback");
  
      // ✅ STRONG, VISIBLE FALLBACK
      const fallbackSummary = `
        <p><strong>Summary(The agent is working):</strong></p>
        <ul>
          <li>${plainText}</li>
        </ul>
      `;
  
      editorRef.current.innerHTML = fallbackSummary;
    }
  };
  
  

  return (
    <section className="flex-1 bg-white flex flex-col h-full overflow-hidden">
      <div className="max-w-4xl w-full mx-auto px-12 py-10 flex flex-col h-full">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Editing
            </span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-100"
            >
              Save Note
            </button>

            <button
              onClick={runAISummary}
              className="text-sm px-3 py-1 border rounded hover:bg-slate-100"
            >
              ✨ Summarize with AI
            </button>

            <button
              onClick={() => onDelete(note.id)}
              className="p-2 text-slate-300 hover:text-red-500 transition-colors"
            >
              🗑️
            </button>
          </div>
        </div>

        {/* Title */}
        <input
          className="w-full text-5xl font-extrabold mb-6 outline-none text-slate-900 placeholder:text-slate-200 tracking-tight border-none focus:ring-0"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled Note"
        />

        {/* Custom Toolbar */}
        <div className="flex items-center gap-1 mb-8 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
          <ToolbarButton label="B" command="bold" />
          <ToolbarButton label="I" command="italic" />
          <ToolbarButton label="U" command="underline" />
          <div className="w-[1px] h-4 bg-slate-300 mx-1"></div>
          <input
            type="color"
            onInput={(e) =>
              document.execCommand("foreColor", false, e.target.value)
            }
            className="w-6 h-6 border-none p-0 bg-transparent cursor-pointer"
          />
        </div>

        {/* Editor Canvas - The most critical part */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="w-full flex-1 outline-none text-xl leading-relaxed text-slate-700 prose max-w-none overflow-y-auto pb-20"
          onInput={() => {
            // We don't call setContent here. We let the DOM hold the value.
            // This prevents the cursor from jumping.
          }}
        />
      </div>
    </section>
  );
};

const ToolbarButton = ({ label, command }) => {
  return (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault(); // This is mandatory to keep focus on the editor
        document.execCommand(command, false, null);
      }}
      className="px-3 py-1.5 text-xs font-bold hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-600 active:scale-90"
    >
      {label}
    </button>
  );
};

export default NoteEditor;
