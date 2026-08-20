import { useState } from "react";
import { Notecard } from "./noteCard";
import { AddForm } from "./addForm";
import { EditForm } from "./editform";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [showPinned, setShowPinned] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showArchived, setShowArchived] = useState(false);

  const noteToEdit = notes.find((note) => note.id === editId);

  function addNoteFromForm(title, content) {
    const newNote = {
      id: Date.now(),
      title: title,
      content: content,
      pinned: false,
      archived: false,
    };

    if (content.trim() === "") {
      alert("Content cannot be empty");
      return;
    }

    if (title.length > 100) {
      alert("Title cannot exceed 100 characters");
      return;
    }

    const duplicate = notes.some((note) => {
      return note.title === title && note.content === content;
    });

    if (duplicate === true) {
      alert("This note already exists");
      return;
    }

    setNotes([...notes, newNote]);
  }

  function editeNotes(id, title, content) {
    const editeNotes = notes.map((note) => {
      if (note.id === id) {
        return {
          ...note,
          title: title,
          content: content,
        };
      }

      return note;
    });

    setNotes(editeNotes);
    setEditId(null);
  }

  function deleteNotes(id) {
    const updatedNotes = notes.filter((note) => {
      return note.id !== id;
    });

    setNotes(updatedNotes);
  }

  function pin(id) {
    setNotes(
      notes.map((note) => {
        if (note.id === id) {
          return {
            ...note,
            pinned: !note.pinned,
          };
        }

        return note;
      })
    );
  }

  function archive(id) {
    setNotes(
      notes.map((note) => {
        if (note.id === id) {
          return {
            ...note,
            archived: !note.archived,
          };
        }

        return note;
      })
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-6">
          My Notes App
        </h1>

        <div className="flex flex-col gap-3 mb-6">
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 border rounded-lg mb-5"
          />

          <div className="flex gap-2">
            <button
              onClick={() => setShowPinned(!showPinned)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg mr-2"
            >
              {showPinned ? "Show All" : "Show Pinned"}
            </button>

            <button
              onClick={() => setShowArchived(!showArchived)}
              className="bg-purple-500 text-white px-4 py-2 rounded-lg"
            >
              {showArchived ? "Show All" : "Archived"}
            </button>
          </div>
        </div>

        <AddForm onAddNote={addNoteFromForm} />

        {noteToEdit && (
          <EditForm
            onEditNote={editeNotes}
            note={noteToEdit}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes
            .filter((note) => {
              return showArchived
                ? note.archived === true
                : note.archived === false;
            })
            .filter((note) => {
              return (
                note.title.toLowerCase().includes(search.toLowerCase()) ||
                note.content.toLowerCase().includes(search.toLowerCase())
              );
            })
            .filter((note) => {
              if (showPinned === true) {
                return note.pinned === true;
              } else {
                return true;
              }
            })
            .sort((a, b) => {
              return b.pinned - a.pinned;
            })
            .map((note) => {
              return (
                <div key={note.id}>
                  <Notecard
                    note={note}
                    onDelete={deleteNotes}
                    onArchive={archive}
                    onPin={pin}
                    onEdit={() => setEditId(note.id)}
                  />
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

export default App;