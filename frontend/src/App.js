import React, { useState } from "react";
import CandidatesTable from "./components/CandidatesTable";
import AdvancedFilters from "./components/AdvancedFilters";
import ChatAssistantModal from "./components/ChatAssistantModal";
import RecruiterAssistantButton from "./components/RecruiterAssistantButton";

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [filters, setFilters] = useState({});
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setFiltersOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-20 px-4">
      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-purple-700 text-3xl font-extrabold">RecruiterHub - Candidates</h1>
          <div className="flex gap-3">
            <RecruiterAssistantButton onClick={() => setAssistantOpen(true)} />
            <button
              onClick={() => setFiltersOpen(true)}
              className="bg-purple-500 px-4 py-2 rounded font-bold text-white shadow hover:bg-purple-700 transition"
            >
              Advanced Filters
            </button>
          </div>
        </header>

        <CandidatesTable data={candidates} />
      </div>

      {/* Advanced Filters Modal */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-xl w-full relative">
            <button
              aria-label="Close advanced filters modal"
              className="absolute top-4 right-6 text-3xl font-bold text-gray-600 hover:text-purple-700"
              onClick={() => setFiltersOpen(false)}
            >
              &times;
            </button>
            <h2 className="text-purple-700 text-2xl font-bold mb-6">Advanced Filters</h2>
            <AdvancedFilters onApply={applyFilters} onClear={() => setFilters({})} />
          </div>
        </div>
      )}

      {/* AI Assistant Modal */}
      {assistantOpen && (
        <div className="fixed right-8 top-20 z-50 w-96 bg-white rounded-xl shadow-2xl border border-gray-100 p-6">
          <div className="font-bold mb-3 pb-2 border-b text-lg">Recruiter Assistant</div>
          <div className="mb-3 h-28 overflow-y-auto border rounded bg-gray-50 p-3 text-gray-700">
            Type a prompt like: <b>"Show me Band A students from IIT Indore with &gt;80 coding %"</b>
          </div>
          <input
            type="text"
            placeholder='Try: "Show me Band A students from IIT Indore..."'
            className="w-full border rounded py-2 px-3 mb-4"
          />
          <div className="flex gap-3">
            <button className="bg-purple-600 text-white px-5 py-2 rounded font-bold shadow hover:bg-purple-700 transition">
              Send
            </button>
            <button
              aria-label="Close assistant modal"
              onClick={() => setAssistantOpen(false)}
              className="ml-auto text-gray-700 text-2xl font-bold px-3 hover:text-purple-700 transition"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
