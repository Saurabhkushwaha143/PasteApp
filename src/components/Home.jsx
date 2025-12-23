import React from "react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addPaste, updateToPastes } from "../redux/pasteSlice.js";
import { useEffect } from "react";
import { FiCopy } from "react-icons/fi";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.paste);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId]);

  function creatPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addPaste(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* TITLE BAR */}
      <div className="flex justify-between items-center mb-4">
        <input
          className="w-full mr-4 px-4 py-3 rounded-lg bg-black text-white border border-gray-700 text-lg"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={creatPaste}
          className="px-4 py-1 bg-indigo-600 text-white rounded-lg"
        >
          {pasteId ? "Update My Paste" : "Add To My Paste"}
        </button>
      </div>

      {/* CODE EDITOR */}
      <div className="relative rounded-xl overflow-hidden border border-gray-700 bg-[#1e1e1e]">
        {/* TOP BAR */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-gray-700">
          <div className="flex gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>

          <button
            onClick={() => {
              navigator.clipboard.writeText(value);
              toast.success("Copied to clipboard");
            }}
            className="text-gray-400 hover:text-white"
          >
            <FiCopy size={18} />
          </button>
        </div>

        {/* EDITOR BODY */}
        <div className="flex text-gray-300 font-mono text-sm leading-6">
          {/* LINE NUMBERS */}
          <div className="px-4 py-4 text-gray-500 select-none text-right min-w-[40px]">
            {value.split("\n").map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* TEXTAREA */}
          <textarea
            className="flex-1 px-4 py-4 bg-transparent outline-none resize-none whitespace-pre-wrap"
            placeholder="Paste content here..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
