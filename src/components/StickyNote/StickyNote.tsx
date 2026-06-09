import Note from "@/types/Note";

type StickyNoteProps = {
    note: Note;
    onDragMouseDown: (event: React.MouseEvent, note: Note) => void,
    onResizeMouseDown: (event: React.MouseEvent, note: Note) => void
}

function StickyNote({ note, onDragMouseDown, onResizeMouseDown }: StickyNoteProps) {
    const { xPosition, yPosition, width, height } = note;

    return (
        <div style={{
            position: "absolute",
            left: xPosition,
            top: yPosition,
            width: width,
            height: height,
            backgroundColor: "#EEF556"
        }}
            onMouseDown={(event) => onDragMouseDown(event, note)}
        >
            <div>Sticky Note</div>

            <div
                style={{
                    position: "absolute",
                    width: "12px",
                    height: "12px",
                    bottom: "0",
                    right: "0",
                    backgroundColor: "#666",
                    cursor: "nwse-resize"
                }}
                onMouseDown={(event) => onResizeMouseDown(event, note)}
            />
        </div>
    )
}

export default StickyNote;