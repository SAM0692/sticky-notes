import { useEffect, useState, RefObject } from "react";
import Note from "@/types/Note";
import { ResizeNoteData } from "@/types/NoteBoard";

type UseResizingProps = {
    boardRef: RefObject<HTMLDivElement | null>;
    setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
    minNoteWidth: number;
    minNoteHeight: number;
};

export function useResizing({
    boardRef,
    setNotes,
    minNoteWidth,
    minNoteHeight
}: UseResizingProps) {
    const [resizeNoteData, setResizeNoteData] = useState<ResizeNoteData | null>(null);

    const handleResizeMouseDown = (event: React.MouseEvent, note: Note) => {
        event.stopPropagation();
        event.preventDefault();

        setResizeNoteData({
            noteId: note.id,
            startMouseX: event.clientX,
            startMouseY: event.clientY,
            startNoteWidth: note.width,
            startNoteHeight: note.height,
            noteX: note.xPosition,
            noteY: note.yPosition
        });
    }

    useEffect(() => {
        if (!resizeNoteData) return;

        function handleResizeMouseMove(event: MouseEvent) {
            if (!resizeNoteData) return;

            const deltaX = event.clientX - resizeNoteData.startMouseX;
            const deltaY = event.clientY - resizeNoteData.startMouseY;

            const currentNoteWidth = Math.max(minNoteWidth, resizeNoteData.startNoteWidth + deltaX);
            const currentNoteHeight = Math.max(minNoteHeight, resizeNoteData.startNoteHeight + deltaY);

            // Get board dimensions
            const board = boardRef.current;

            if (!board) return;

            const boardWidth = board.clientWidth;
            const boardHeight = board.clientHeight;

            const widthLimit = boardWidth - resizeNoteData.noteX;
            const heightLimit = boardHeight - resizeNoteData.noteY;

            const updatedNoteWidth = Math.min(currentNoteWidth, widthLimit);
            const updatedNoteHeight = Math.min(currentNoteHeight, heightLimit);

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

    return { handleResizeMouseDown }
}