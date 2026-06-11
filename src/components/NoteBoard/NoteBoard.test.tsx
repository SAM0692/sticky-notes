import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NoteBoard from "./NoteBoard";

function mockBoardSize(
    width: number,
    height: number
) {
    const board = screen.getByTestId("note-board");

    Object.defineProperty(board, "clientWidth", {
        configurable: true,
        value: width
    });

    Object.defineProperty(board, "clientHeight", {
        configurable: true,
        value: height
    });
}

test("creates a new note when button is clicked", async () => {
    render(<NoteBoard />);

    const button = screen.getByRole("button", { name: /new note/i });

    await userEvent.click(button);

    const notes = screen.getAllByTestId("sticky-note");

    expect(notes).toHaveLength(1);
});

test("creates multiple notes", async () => {
    render(<NoteBoard />);

    const button = screen.getByRole("button", { name: /new note/i });

    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    const notes = screen.getAllByTestId("sticky-note");

    expect(notes).toHaveLength(3);
});

test("moves a note when dragged", async () => {
    render(<NoteBoard />);

    mockBoardSize(1200, 800);

    fireEvent.click(screen.getByRole("button", { name: /new note/i }));

    const note = screen.getByTestId("sticky-note");

    expect(note).toBeTruthy();

    fireEvent.mouseDown(note!, {
        clientX: 100,
        clientY: 100
    });

    fireEvent.mouseMove(window, {
        clientX: 200,
        clientY: 200
    });

    fireEvent.mouseUp(window);

    expect(note).toHaveStyle({
        left: "200px",
        top: "300px"
    });
});

test("deletes note when dropped on trash zone", async () => {
    render(<NoteBoard />);

    mockBoardSize(1200, 800);

    fireEvent.click(screen.getByRole("button", { name: /new note/i }));

    const note = screen.getByTestId("sticky-note");

    expect(note).toBeTruthy();

    fireEvent.mouseDown(note!, {
        clientX: 100,
        clientY: 100
    });

    fireEvent.mouseMove(window, {
        clientX: 1000,
        clientY: 550
    });

    fireEvent.mouseUp(window);

    expect(screen.queryByTestId("sticky-note")).not.toBeInTheDocument();
});