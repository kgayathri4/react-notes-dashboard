import { useState,useContext,useRef,useEffect } from "react";
import { NotesContext } from "../context/NotesContext";
function NoteInput(){
    const {notes,setNotes}=useContext(NotesContext);
    const [input,setInput]=useState("");
    const inputRef=useRef(null);
    useEffect(()=>{
        inputRef.current.focus();
    },[]);
    const addNote=()=>{
        if(input.trim()==="") return;
        setNotes([...notes,input]);
        setInput("");
    };
    return(
        <div>
            <input ref={inputRef} type="text" placeholder="Enter note" value={input} onChange={(e)=>setInput(e.target.value)}/>
            <button onClick={addNote}>Add Note</button>
        </div>
    );
}

export default NoteInput;