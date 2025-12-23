import React from "react";
import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addPaste, updateToPastes } from "../redux/pasteSlice.js";
import { useEffect } from "react";
import { FiCopy } from "react-icons/fi";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.paste);
  const paste = allPastes.filter((p) => p._id === id)[0];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* TITLE BAR */}
      <div className="flex justify-between items-center mb-4">
        <input
          className="w-full mr-4 px-4 py-3 rounded-lg bg-black text-white border border-gray-700 text-lg"
          value={paste.title}
          disabled
        />

        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
          Add To My Paste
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
              navigator.clipboard.writeText(paste.content);
              toast.success("Copied to clipboard");
            }}
            className="text-gray-400 hover:text-white"
          >
            <FiCopy size={18} />
          </button>
        </div>

        {/* CODE CONTENT */}
        <div className="flex text-gray-300 font-mono text-sm leading-6">
          {/* LINE NUMBERS */}
          <div className="px-4 py-4 text-gray-500 select-none text-right">
            {paste.content.split("\n").map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* TEXT */}
          <pre className="px-4 py-4 overflow-x-auto whitespace-pre-wrap">
            {paste.content}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
