import { useState } from "react";

export const EditForm = (props) => {
    // Initialize local fields from the note selected by App.
    const [title, setTitle] = useState(props.note.title);
    const [content, setContent] = useState(props.note.content);

    return (
        <div className="bg-white border rounded-xl p-5 mb-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Edit a Note</h2>

            <input
                className="w-full p-3 border rounded-lg mb-3"
                type="text"
                placeholder="note-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="w-full p-3 border rounded-lg mb-3"
                placeholder="Write Your Note"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                // Send the note id and edited fields back to App for saving.
                onClick={() => {
                    props.onEditNote(props.note.id, title, content);
                }}
            >
                Edit
            </button>
        </div>
    );
};