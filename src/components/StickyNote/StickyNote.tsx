type StickyNoteProps = {
    xPosition: number;
    yPosition: number;
    width: number;
    height: number;
}

function StickyNote({ xPosition, yPosition, width, height }: StickyNoteProps) {
    return (
        <div style={{
            position: "absolute",
            left: xPosition,
            top: yPosition,
            width: width,
            height: height,
            backgroundColor: "#EEF556"
        }}
        >
            Sticky Note
        </div>
    )
}

export default StickyNote;