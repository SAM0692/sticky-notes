export type DragNoteData = {
    noteId: string;
    startMouseX: number;
    startMouseY: number;
    startNoteX: number;
    startNoteY: number;
}

export type ResizeNoteData = {
    noteId: string;
    startMouseX: number;
    startMouseY: number;
    startNoteWidth: number;
    startNoteHeight: number;
}