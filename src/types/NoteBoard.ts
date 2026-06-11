export type DragNoteData = {
    noteId: string;
    startMouseX: number;
    startMouseY: number;
    startNoteX: number;
    startNoteY: number;
    currentNoteX: number;
    currentNoteY: number;
    noteWidth: number;
    noteHeight: number;
}

export type ResizeNoteData = {
    noteId: string;
    startMouseX: number;
    startMouseY: number;
    startNoteWidth: number;
    startNoteHeight: number;
    noteX: number;
    noteY: number;
}