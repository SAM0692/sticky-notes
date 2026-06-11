import { useState, useRef } from 'react';
import Note from '@/types/Note';
import StickyNote from '../StickyNote/StickyNote';
import "./NoteBoard.css";
import { useDragging } from '../../hooks/useDragging';
import { useResizing } from '../../hooks/useResizing';

const MIN_NOTE_WIDTH = 100;
const MIN_NOTE_HEIGHT = 100;

const TRASH_ZONE_WIDTH = 120;
const TRASH_ZONE_HEIGHT = 80;

const defaultNoteValues = {
    xPosition: 100,
    yPosition: 200,
    width: 300,
    height: 200
}

function NoteBoard() {
    const [notes, setNotes] = useState<Note[]>([]);
    const boardRef = useRef<HTMLDivElement>(null);

    const { handleDragMouseDown } = useDragging({
        boardRef,
        setNotes,
        trashWidth: TRASH_ZONE_WIDTH,
        trashHeight: TRASH_ZONE_HEIGHT
    });

    const { handleResizeMouseDown } = useResizing({
        boardRef,
        setNotes,
        minNoteWidth: MIN_NOTE_WIDTH,
        minNoteHeight: MIN_NOTE_HEIGHT
    })

    const handleNewNoteClick = () => {
        setNotes([...notes, {
            id: crypto.randomUUID(),
            xPosition: defaultNoteValues.xPosition,
            yPosition: defaultNoteValues.yPosition,
            width: defaultNoteValues.width,
            height: defaultNoteValues.height
        }])
    }

    return (
        <div
            ref={boardRef}
            data-testid="note-board"
            className="note-board"
        >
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

            <div
                className="trash-zone"
                style={{
                    width: TRASH_ZONE_WIDTH,
                    height: TRASH_ZONE_HEIGHT
                }}
            >
                🗑️ Trash
            </div>
        </div>
    )
}

export default NoteBoard;