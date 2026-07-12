import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const NoteContext = createContext()

export const NoteProvider = ({ children }) => {
    const [notes, setNotes] = useState([])

    const addNote = (title, note) => {
        const newNote = {
            id: Date.now(),
            title,
            note
        };

        setNotes((prev) => [...prev, newNote]);
    }

    const deleteNote = (id) => {
        setNotes((prev) => prev.filter((item) => item.id !== id))
    }

    const editNote = (id, title, note) => {
        setNotes((prev) => prev.map((item) => item.id === id ? { ...item, title, note } : item));
    }

    return (
        <NoteContext.Provider
            value={{
                notes,
                addNote,
                deleteNote,
                editNote
            }}
        >
            {children}
        </NoteContext.Provider>
    )
}