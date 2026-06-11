import { useEffect, useState, RefObject } from "react";
import Note from "@/types/Note";
import { DragNoteData } from "@/types/NoteBoard";

type UseDraggingProps = {
    boardRef: RefObject<HTMLDivElement | null>;
    setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
    trashWidth: number;
    trashHeight: number;
};

// Helper type and function to verify collision
type RectanglePosition = {
    left: number;
    right: number;
    top: number;
    bottom: number;
}

function rectangleIntersect(rectA: RectanglePosition, rectB: RectanglePosition) {
    return (
        rectA.left < rectB.right &&
        rectA.right > rectB.left &&
        rectA.top < rectB.bottom &&
        rectA.bottom > rectB.top
    )
}

export function useDragging({
    boardRef,
    setNotes,
    trashWidth,
    trashHeight
}: UseDraggingProps) {
    const [dragNoteData, setDragNoteData] = useState<DragNoteData | null>();

    const handleDragMouseDown = (event: React.MouseEvent, note: Note) => {
        event.preventDefault();

        setDragNoteData({
            noteId: note.id,
            startMouseX: event.clientX,
            startMouseY: event.clientY,
            startNoteX: note.xPosition,
            startNoteY: note.yPosition,
            currentNoteX: note.xPosition,
            currentNoteY: note.yPosition,
            noteWidth: note.width,
            noteHeight: note.height
        });
    };

    useEffect(() => {
        if (!dragNoteData) return;


        function handleDragMouseMove(event: MouseEvent) {
            if (!dragNoteData) return;

            const deltaX = event.clientX - dragNoteData.startMouseX;
            const deltaY = event.clientY - dragNoteData.startMouseY;

            const currentNoteX = dragNoteData.startNoteX + deltaX;
            const currentNoteY = dragNoteData.startNoteY + deltaY;

            // Get board dimensions
            const board = boardRef.current;

            if (!board) return;

            const boardWidth = board.clientWidth;
            const boardHeight = board.clientHeight;

            const xLimit = boardWidth - dragNoteData.noteWidth;
            const yLimit = boardHeight - dragNoteData.noteHeight;

            const updatedNoteX = Math.max(0, Math.min(currentNoteX, xLimit));
            const updatedNoteY = Math.max(0, Math.min(currentNoteY, yLimit));

            setNotes(notes => notes.map(
                note => note.id === dragNoteData.noteId
                    ? { ...note, xPosition: updatedNoteX, yPosition: updatedNoteY }
                    : note
            )
            );

            setDragNoteData(prev => ({
                ...prev!,
                currentNoteX: updatedNoteX,
                currentNoteY: updatedNoteY
            }));
        }

        function handleDragMouseUp() {
            if (!dragNoteData) {
                setDragNoteData(null);
                return;
            }

            // Get board dimensions
            const board = boardRef.current;

            if (!board) {
                setDragNoteData(null);
                return;
            }

            const boardWidth = board.clientWidth;
            const boardHeight = board.clientHeight;

            const trashRect: RectanglePosition = {
                left: boardWidth - trashWidth,
                right: boardWidth,
                top: boardHeight - trashHeight,
                bottom: boardHeight
            }

            const noteRect: RectanglePosition = {
                left: dragNoteData.currentNoteX,
                right: dragNoteData.currentNoteX + dragNoteData.noteWidth,
                top: dragNoteData.currentNoteY,
                bottom: dragNoteData.currentNoteY + dragNoteData.noteHeight
            };

            const shouldDelete = rectangleIntersect(trashRect, noteRect);

            if (shouldDelete) {
                setNotes(
                    notes =>
                        notes.filter(note => note.id !== dragNoteData.noteId)
                );
            }

            setDragNoteData(null);
        }

        window.addEventListener("mousemove", handleDragMouseMove);
        window.addEventListener("mouseup", handleDragMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleDragMouseMove);
            window.removeEventListener("mouseup", handleDragMouseUp);
        }

    }, [dragNoteData]);

    return { handleDragMouseDown };
}