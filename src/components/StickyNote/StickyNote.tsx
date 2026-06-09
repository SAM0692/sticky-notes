import Note from "@/types/Note";

type StickyNoteProps = {
    note: Note;
    onMouseDown: (event: React.MouseEvent, note: Note) => void
}

function StickyNote({ note, onMouseDown }: StickyNoteProps) {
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
            onMouseDown={(event) => onMouseDown(event, note)}
        >
            Sticky Note
        </div>
    )
}

export default StickyNote;