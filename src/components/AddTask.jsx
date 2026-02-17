import { useState } from "react";
import PropTypes from "prop-types";

function AddTask({ onAddTaskClick }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    return (
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
            <input
                className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
                type="text"
                placeholder="Add a Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
                type="text"
                placeholder="Add a Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button
                onClick={() => {
                    // ensure that the user has entered a title and description
                    if (!title.trim() || !description.trim()) {
                        return alert("Please fill in both title and description");
                    }
                    onAddTaskClick(title, description);
                    setTitle("");
                    setDescription("");
                }}
                className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
            >
                Add Task
            </button>
        </div>
    );
}

AddTask.propTypes = {
    onAddTaskClick: PropTypes.func.isRequired,
};

export default AddTask;