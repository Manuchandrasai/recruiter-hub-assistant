import React from "react";

export default function RecruiterAssistantButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="ml-2 bg-purple-500 text-white px-4 py-2 rounded font-bold shadow-md hover:bg-purple-700 transition"
      title="Open AI Assistant"
    >
      AI Assistant
    </button>
  );
}
