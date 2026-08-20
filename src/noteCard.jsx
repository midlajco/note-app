export const Notecard = (props) => {
        return (
                <div className="bg-white border rounded-xl p-5 mb-4 shadow hover:shadow-2xl">
                        <h2 className="text-xl font-bold mb-2">{props.note.title}</h2>
                        <p className="text-gray-600 mb-4">{props.note.content}</p>

                        {/* Each button calls an App callback with this card's note id. */}
                        <button
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg mr-2"
                                onClick={() => props.onDelete(props.note.id)}
                        >
                                Delete
                        </button>
                        <button
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg mr-2"
                                onClick={() => props.onArchive(props.note.id)}
                        >
                                {props.note.archived ? "UnArchieve" : "Archieve"}
                        </button>
                        <button
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg mr-2"
                                onClick={() => props.onPin(props.note.id)}
                        >
                                {props.note.pinned ? "Unpin" : "pin"}
                        </button>
                        <button
                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg"
                                onClick={props.onEdit}
                        >
                                Edit
                        </button>
    </div>
        );
};