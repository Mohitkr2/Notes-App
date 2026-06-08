import React from "react";
import { Plus, StickyNote } from "lucide-react";
import { useState } from "react";
import Notes from "./Components/Notes";

const App = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "First Note",
      content: "This is the content of the first note.",
    },
    {
      id: 2,
      title: "Second Note",
      content: "This is the content of the second note.",
    },
  ]);

  const [text, setText] = useState("");
  const [isToggle, setIsToggle] = useState(false);
  const addNote = () => {
    if (text.length == 0) {
      setText("Please Write Something");
      return;
    }
    setNotes((prev) => [
      ...prev,
      { id: new Date().toLocaleString(), title: text },
    ]);
    setText("");
    setIsToggle(false);
  };
  const deleteNote = (id) =>{
    setNotes((prev) => prev.filter((note)=> note.id !== id))
  }
  return (
    <div className="w-screen min-h-screen flex flex-col bg-gray-900 text-white overflow-x-hidden p-8">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-6xl flex items-center gap-2 text-cyan-400 font-bold drop-shadow-lg">
          <StickyNote size={40} color="aqua" />
          NOTE
        </h1>
        <p className="font-semibold text-gray-400 text-lg text-center">
          Write your thoughts & Download it
        </p>
      </div>
      <div
        className="flex flex-col items-center gap-2 mt-15 w-full active:scale-90 bg-linear-to-br from-cyan-500 to-cyan-800 p-6 rounded-lg cursor-pointer transition-all duration-300 ease-in-out"
        onClick={() => setIsToggle(true)}
      >
        <Plus size={50} />
      </div>
      {isToggle ? (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:h-1/2 md:w-2/7 border border-cyan-400 flex flex-col items-center gap-2 p-8 bg-gray-900 rounded-lg ">
          <h1 className="md:text-2xl text-xl font-semibold">
            Write Your Notes..
          </h1>
          <textarea
            name="note"
            id="note"
            onChange={(e) => setText(e.target.value)}
            value={text}
            className="text-white bg-gray-700 rounded-lg w-full h-full"
          ></textarea>
          <div className="flex gap-2">
            <button
              className="bg-cyan-400 p-2 text-black rounded-lg mt-4 active:scale-90"
              onClick={addNote}
            >
              Add
            </button>
            <button
              className="bg-cyan-400 p-2 text-black rounded-lg mt-4 active:scale-90"
              onClick={() => setIsToggle(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        ""
      )}
      <div>
        {notes.length > 0 ? (
          <div className='flex flex-wrap justify-center items-center gap-4 mt-8'>
            {notes.map((note) => (
              <Notes id={note.id} note={note.title} deleteNote={deleteNote} />
            ))}
          </div>
        ) : (
          <h1>No Notes Are Available.</h1>
        )}
      </div>
    </div>
  );
};

export default App;
