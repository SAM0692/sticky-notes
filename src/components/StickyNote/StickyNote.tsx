import Note from "@/types/Note";
import './StickyNote.css';

type StickyNoteProps = {
    note: Note;
    onDragMouseDown: (event: React.MouseEvent, note: Note) => void,
    onResizeMouseDown: (event: React.MouseEvent, note: Note) => void
}

function StickyNote({ note, onDragMouseDown, onResizeMouseDown }: StickyNoteProps) {
    const { xPosition, yPosition, width, height } = note;

    return (
        <div
            data-testid="sticky-note"
            className="sticky-note"
            style={{
                left: xPosition,
                top: yPosition,
                width: width,
                height: height
            }}
            onMouseDown={(event) => onDragMouseDown(event, note)}
        >
            <div>Sticky Note</div>

            <div
                className="resize-handler"
                onMouseDown={(event) => onResizeMouseDown(event, note)}
            />
        </div>
    )
}

export default StickyNote;