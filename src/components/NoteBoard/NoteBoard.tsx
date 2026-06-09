import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Note from '@/types/Note';
import StickyNote from '../StickyNote/StickyNote';
import "./NoteBoard.css";
import { DragNoteData, ResizeNoteData } from '@/types/NoteBoard';

const MIN_NOTE_WIDTH = 100;
const MIN_NOTE_HEIGHT = 100;

const defaultNoteValues = {
    xPosition: 100,
    yPosition: 200,
    width: 300,
    height: 200
}

function NoteBoard() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [dragNoteData, setDragNoteData] = useState<DragNoteData | null>(null);
    const [resizeNoteData, setResizeNoteData] = useState<ResizeNoteData | null>(null);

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
        event.preventDefault();

        setDragNoteData({
            noteId: note.id,
            startMouseX: event.clientX,
            startMouseY: event.clientY,
            startNoteX: note.xPosition,
            startNoteY: note.yPosition
        });
    }

    const handleResizeMouseDown = (event: React.MouseEvent, note: Note) => {
        event.stopPropagation();
        event.preventDefault();

        setResizeNoteData({
            noteId: note.id,
            startMouseX: event.clientX,
            startMouseY: event.clientY,
            startNoteWidth: note.width,
            startNoteHeight: note.height
        });
    }

    // Handle note dragging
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

    }, [dragNoteData]);

    // Handle note resizing
    useEffect(() => {
        if (!resizeNoteData) return;

        function handleResizeMouseMove(event: MouseEvent) {
            if (!resizeNoteData) return;

            const deltaX = event.clientX - resizeNoteData.startMouseX;
            const deltaY = event.clientY - resizeNoteData.startMouseY;

            const updatedNoteWidth = Math.max(MIN_NOTE_WIDTH, resizeNoteData.startNoteWidth + deltaX);
            const updatedNoteHeight = Math.max(MIN_NOTE_HEIGHT, resizeNoteData.startNoteHeight + deltaY);

            setNotes(notes => notes.map(
                note => note.id === resizeNoteData.noteId
                    ? { ...note, width: updatedNoteWidth, height: updatedNoteHeight }
                    : note
            )
            );
        }

        function handleResizeMouseUp() {
            setResizeNoteData(null);
        }

        window.addEventListener("mousemove", handleResizeMouseMove);
        window.addEventListener("mouseup", handleResizeMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleResizeMouseMove);
            window.removeEventListener("mouseup", handleResizeMouseUp);
        }

    }, [resizeNoteData]);

    return (
        <div className="note-board">
            <div>
                <button
                    className="new-note-button"
                    onClick={handleNewNoteClick}
                >New Note</button>
            </div>
            {notes.map((note) => {
                return (
                    <StickyNote
                        key={note.id}
                        note={note}
                        onDragMouseDown={handleDragMouseDown}
                        onResizeMouseDown={handleResizeMouseDown}
                    />
                );
            })}
        </div>
    )
}

export default NoteBoard;