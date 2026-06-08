import React from "react";
import { Trash, Save } from "lucide-react";

const Notes = ({ note, id, deleteNote }) => {
  const handleDownload = (e) => {
    e.preventDefault();
    const blob = new Blob([note],{type: "text/plain"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    if(note.length > 5){
      a.download = `${note.slice}(0,5).txt`;
    } else{
      a.download = `${note}.txt`
    }
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col items-center w-64 h-64 bg-gray-800 rounded-lg shadow-lg p-6 m-4 ">
      <div className=" flex justify-center w-full items-center bg-cyan-600 rounded-lg p-2 mb-6">
        <p className="text-sm text-white">{id}</p>
      </div>
      <h1 className="text-lg font-bold text-center px-2 mt-4 wrap-break-word">
        {note}
      </h1>
      <div className="flex justify-between w-full bg-cyan-700 rounded-lg  p-2 mt-auto">
        <button className="text-black active:scale-90" onClick={()=> deleteNote(id)}>
          <Trash />
        </button>
        <button className="text-black active:scale-90" onClick={handleDownload}>
          <Save />
        </button>
      </div>
    </div>
  );
};

export default Notes;
