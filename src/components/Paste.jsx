import React, { use, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice.js";
import toast from "react-hot-toast";

import { FiEdit, FiTrash2, FiShare2, FiEye, FiCopy } from "react-icons/fi";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.paste);
  const [searchTerm, setesarchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter(
    (paste) =>
      paste.title.trim() !== "" &&
      paste.content.trim() !== "" &&
      paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  function handleShare(paste) {
    if (navigator.share) {
      navigator.share({
        title: paste.title,
        text: paste.content,
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported on this browser");
    }
  }
 


  return (
    <div>
      <div className="flex flex-row gap-x-5 items-start">
        <input
          className="w-full dark:bg-black text-white border border-input rounded-md p-2"
          type="Search"
          placeholder="Search pastes..."
          value={searchTerm}
          onChange={(e) => setesarchTerm(e.target.value)}
        />
      </div>
      <div className="flex flex-col border-2 boder-yellow-800 rounded-md mt-4">
        <div>
          <h2 className="px-4 text-4xl font-bold border-b dark:border-gray-600 pb-4">
            All Paste
          </h2>
        </div>
        <div className="w-full px-4 pt-4 pb-4">
          <div className="flex flex-col gap-6">
            {filteredData.length > 0 &&
              filteredData.map((paste) => {
                if (!paste.title && !paste.content) return null;

                return (
                  <div
                    className="flex flex-col sm:flex-row justify-between border border-gray-600 rounded-md p-4"
                    key={paste._id}
                  >
                    <div>
                      <div className="max-w-3xl">
                        <p className="text-4xl font-semibol">{paste.title}</p>
                      </div>
                      <div>
                        <p className="text-gray-300 line-clamp-2 mt-2">
                          {paste.content}
                        </p>
                        {paste.content.length > 120 && (
                          <a
                            href={`/paste/${paste._id}`}
                            className="text-blue-500 text-sm hover:underline"
                          >
                            Read more
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-4 mt-4 sm:mt-0">
                      <div className="flex items-center gap-3">
                        <a
                          href={`/?pasteId=${paste._id}`}
                          className="p-2 rounded-md border hover:bg-gray-800 transition"
                          title="Edit"
                        >
                          <FiEdit size={18} />
                        </a>

                        <button
                          onClick={() => handleDelete(paste._id)}
                          className="p-2 rounded-md border hover:bg-red-900 transition"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>

                        <button
                          onClick={() => handleShare(paste)}
                          className="p-2 hover:bg-gray-700 rounded"
                          title="Share"
                        >
                          <FiShare2 size={18} />
                        </button>

                        <a
                          href={`/paste/${paste._id}`}
                          className="p-2 rounded-md border hover:bg-gray-800 transition"
                          title="View"
                        >
                          <FiEye size={18} />
                        </a>

                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(paste.content);
                            toast.success("Copied to clipboard");
                          }}
                          className="p-2 rounded-md border hover:bg-gray-800 transition"
                          title="Copy"
                        >
                          <FiCopy size={18} />
                        </button>
                      </div>
                      <div className="mt-2 text-sm text-gray-400">
                        {new Date(paste.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
