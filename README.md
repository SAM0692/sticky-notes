# Sticky Notes

This project is a single-page application that demonstrates a few basic features commonly found in a sticky notes application; namely, it features creating, dragging, and resizing a note.

The app consists of 2 components. The NoteBoard is the main component, and it is responsible for managing the state of the notes list and of the events related to the features previously mentioned; it is also here where the logic to handle them is implemented. The second component, StickyNote, is a presentational component responsible for rendering the individual notes managed in the parent NoteBoard by using the position and dimensions passed as props.

New notes are created through the New Note button, which will trigger the action that updates the state array containing the notes. This results in a new note rendering at a default position and dimensions; these attributes can be changed by clicking and dragging the note to a new position or doing a similar action within the denoted area at the bottom right corner in order to change its size.

Since this is a small application, this architecture works since it keeps things simple and yet maintainable and scalable. Centralizing the source of truth for the note's position and dimensions makes the drag and resize operations easier and allows that data to be used with other components that may be added in the future.

## Running the application

In the project directory, run:

### `npm start`

