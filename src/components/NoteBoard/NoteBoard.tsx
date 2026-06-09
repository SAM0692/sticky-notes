import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Note from '@/types/Note';
import StickyNote from '../StickyNote/StickyNote';

type DragNoteData = {
    noteId: string;
    startMouseX: number;
    startMouseY: number;
    startNoteX: number;
    startNoteY: number;
}

const defaultNoteValues = {
    xPosition: 100,
    yPosition: 200,
    width: 300,
    height: 200
}

function NoteBoard() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [dragNoteData, setDragNoteData] = useState<DragNoteData | null>(null);

    useEffect(() => {
        if (!dragNoteData) return;

        function handleDragMouseMove(event: MouseEvent) {
            if (!dragNoteData) return;

            const deltaX = event.clientX - dragNoteData.startMouseX;
            const deltaY = event.clientY - dragNoteData.startMouseY;

            const updatedNoteX = dragNoteData.startNoteX + deltaX;
            const updatedNoteY = dragNoteData.startNoteY + deltaY;

            setNotes(notes => notes.map(
                note => note.id === dragNoteData.noteId
                    ? { ...note, xPosition: updatedNoteX, yPosition: updatedNoteY }
                    : note
            )
            );
        }

        function handleDragMouseUp() {
            setDragNoteData(null);
        }

        window.addEventListener("mousemove", handleDragMouseMove);
        window.addEventListener("mouseup", handleDragMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleDragMouseMove);
            window.removeEventListener("mouseup", handleDragMouseUp);
        }

    }, [dragNoteData])

    const handleNewNoteClick = () => {
        setNotes([...notes, {
            id: uuidv4(),
            xPosition: defaultNoteValues.xPosition,
            yPosition: defaultNoteValues.yPosition,
            width: defaultNoteValues.width,
            height: defaultNoteValues.height
        }])
    }

    const handleDragMouseDown = (event: React.MouseEvent, note: Note) => {
        setDragNoteData({
            noteId: note.id,
            startMouseX: event.clientX,
            startMouseY: event.clientY,
            startNoteX: note.xPosition,
            startNoteY: note.yPosition
        });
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
                        note={note}
                        onMouseDown={handleDragMouseDown}
                    />
                );
            })}
        </div>
    )
}

export default NoteBoard;