import { useState } from "react";

export const AddForm = (props) => {
  // These controlled values hold the text while the user fills out the form.
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <div className="bg-white border rounded-xl p-5 mb-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-4">Create a Note</h2>

      <input
        className="w-full p-3 border rounded-lg mb-3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="note-title"
      />

      <textarea
        className="w-full p-3 border rounded-lg mb-3"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write Your Note"
      />

      <button
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
        onClick={() => {
          // Send the form values to App, then clear this form for the next note.
          props.onAddNote(title, content);
          setTitle("");
          setContent("");
        }}
      >
        Add Note
      </button>
    </div>
  );
};