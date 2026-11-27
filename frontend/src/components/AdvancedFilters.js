import React, { useState } from "react";

export default function AdvancedFilters({ onApply, onClear }) {
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [band, setBand] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply({
      college,
      branch,
      band,
      minScore: minScore ? parseFloat(minScore) : null,
      maxScore: maxScore ? parseFloat(maxScore) : null,
    });
  };

  const handleClear = () => {
    setCollege("");
    setBranch("");
    setBand("");
    setMinScore("");
    setMaxScore("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border border-gray-200 p-4 rounded-lg bg-white shadow-sm w-full">
      <div>
        <label className="block text-sm font-bold mb-1 text-gray-700">College Name</label>
        <input
          value={college}
          onChange={(e) => setCollege(e.target.value)}
          placeholder="College Name"
          className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring focus:border-purple-500"
        />
      </div>
      <div>
        <label className="block text-sm font-bold mb-1 text-gray-700">Branch</label>
        <input
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          placeholder="Branch"
          className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring focus:border-purple-500"
        />
      </div>
      <div>
        <label className="block text-sm font-bold mb-1 text-gray-700">GEST Band</label>
        <select value={band} onChange={(e) => setBand(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring focus:border-purple-500">
          <option value="">Select Band</option>
          <option value="A++">A++</option>
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-bold mb-1 text-gray-700">Score Range</label>
        <div className="flex space-x-2">
          <input
            type="number"
            min="0"
            max="100"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            placeholder="Min"
            className="w-1/2 border border-gray-300 rounded px-3 py-2 text-base"
          />
          <input
            type="number"
            min="0"
            max="100"
            value={maxScore}
            onChange={(e) => setMaxScore(e.target.value)}
            placeholder="Max"
            className="w-1/2 border border-gray-300 rounded px-3 py-2 text-base"
          />
        </div>
      </div>
      <div className="flex justify-between py-1">
        <button type="button" onClick={handleClear} className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400 font-semibold">
          Clear Filters
        </button>
        <button type="submit" className="bg-purple-500 text-white px-4 py-1 rounded font-semibold hover:bg-purple-700">
          Apply Filters
        </button>
      </div>
    </form>
  );
}
