import { useContext, useState, useMemo } from "react";
import { NotesContext } from "../context/NotesContext";

function NoteList() {

  const { notes } = useContext(NotesContext);

  const [selectedIndex, setSelectedIndex] = useState(null);

  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <div>

      <h3>Total Notes: {totalNotes}</h3>

      <ul>
        {notes.map((note, index) => (
          <li
            key={index}
            onClick={() => setSelectedIndex(index)}
            style={{
              background: selectedIndex === index ? "yellow" : "white",
              cursor: "pointer",
              margin: "5px",
              padding: "5px"
            }}
          >
            {note}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default NoteList;