import React, { useState } from "react";
import { applyFilterPrompt, exportCandidatesCSV } from "../api/assistantApi";

export default function ChatAssistantModal({ open, onClose, onFiltersApplied }) {
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([]);
  const [previewFilters, setPreviewFilters] = useState(null);

  const handleSend = async () => {
    if (!message.trim()) return;
    const response = await applyFilterPrompt(message);
    setConversation((conv) => [
      ...conv,
      { sender: "Recruiter", text: message },
      { sender: "Assistant", text: response.preview },
    ]);
    setPreviewFilters(response.filters);
    setMessage("");
  };

  const handleApplyFilters = () => {
    onFiltersApplied(previewFilters);
    onClose();
  };

  const handleExportCSV = async () => {
    const csvBlob = await exportCandidatesCSV(previewFilters);
    const url = window.URL.createObjectURL(csvBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "candidates.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (!open) return null;

  return (
    <div className="absolute right-3 top-1 z-50 bg-white w-96 rounded-xl shadow-xl border border-gray-200 p-5 text-[16px]">
      <div className="font-bold mb-3 pb-2 border-b text-lg">Recruiter Assistant</div>
      <div className="mb-2 h-28 overflow-y-auto border border-gray-100 rounded bg-gray-50 p-2">
        {conversation.length === 0 && (
          <div className="text-gray-400">
            Type a prompt like: <b>&quot;Show me Band A students from IIT Indore with &gt;80 coding %&quot;</b>
          </div>
        )}
        {conversation.map((msg, idx) => (
          <div key={idx} className={msg.sender === "Recruiter" ? "text-right mb-1" : "text-left mb-1"}>
            <span className={msg.sender === "Recruiter" ? "text-purple-700 font-bold" : "text-gray-700"}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border rounded py-2 px-3 mb-3 text-[15px]"
        placeholder='Try: "Show me Band A students from IIT Indore with >80 coding %"'
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />
      <div className="flex items-center gap-3">
        <button
          onClick={handleSend}
          className="bg-purple-500 text-white px-5 py-2 rounded font-semibold shadow hover:bg-purple-700 transition"
        >
          Send
        </button>
        <button
          onClick={onClose}
          className="ml-auto text-gray-700 text-xl font-bold px-2 hover:text-purple-700 transition"
          aria-label="Close"
        >
          &times;
        </button>
      </div>
      {previewFilters && (
        <div className="mt-5 border-t pt-3">
          <div className="text-sm mb-2 font-bold">Filters to apply:</div>
          <pre className="bg-gray-100 p-2 rounded max-h-24 overflow-auto text-xs">{JSON.stringify(previewFilters, null, 2)}</pre>
          <div className="flex mt-2 gap-2">
            <button
              onClick={handleApplyFilters}
              className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-800 transition"
            >
              Apply Filters
            </button>
            <button
              onClick={handleExportCSV}
              className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-800 transition"
            >
              Export CSV
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
