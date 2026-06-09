import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Note from '@/types/Note';
import StickyNote from '../StickyNote/StickyNote';

const defaultNoteValues = {
    xPosition: 100,
    yPosition: 200,
    width: 300,
    height: 200
}

function NoteBoard() {
    const [notes, setNotes] = useState<Note[]>([]);

    const handleNewNoteClick = () => {
        setNotes([...notes, {
            id: uuidv4(),
            xPosition: defaultNoteValues.xPosition + (notes.length * 100),
            yPosition: defaultNoteValues.yPosition + (notes.length * 100),
            width: defaultNoteValues.width,
            height: defaultNoteValues.height
        }])
    }

    return (
        <div style={{ width: "100%", height: "100vh", backgroundColor: "#e6e6e6" }}>
            <div>
                <button
                    name="new-note"
                    onClick={handleNewNoteClick}
                >New Note</button>
            </div>
            {notes.map((note) => {
                return (
                    <StickyNote
                        key={note.id}
                        xPosition={note.xPosition}
                        yPosition={note.yPosition}
                        width={note.width}
                        height={note.height}
                    />
                );
            })}
        </div>
    )
}

export default NoteBoard;