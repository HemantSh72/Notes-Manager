import { useState } from "react";

const NoteForm = ({ onAddNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;

    onAddNote({
      _id: Date.now(),
      title,
      content,
    });

    setTitle("");
    setContent("");
  };

  return (
    <>
      <h3 className="form-title">Add New Note</h3>

      <div className="form-group">
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="btn" onClick={handleSubmit}>
          Save Note
        </button>
      </div>
    </>
  );
};

export default NoteForm;
