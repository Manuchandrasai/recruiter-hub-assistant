import React from "react";

export default function CandidatesTable({ data }) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow mt-4">
      <table className="min-w-full text-sm border border-gray-200 rounded">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left font-bold">Student Name</th>
            <th className="px-4 py-2 text-left font-bold">Rank</th>
            <th className="px-4 py-2 text-left font-bold">Percentile</th>
            <th className="px-4 py-2 text-left font-bold">College Name</th>
            <th className="px-4 py-2 text-left font-bold">GEST Band</th>
            <th className="px-4 py-2 text-left font-bold">GEST Score</th>
            <th className="px-4 py-2 text-left font-bold">Technical Skills</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center py-6 text-gray-400">
                No candidates available
              </td>
            </tr>
          )}
          {data.map((candidate) => (
            <tr key={candidate.user_id} className="hover:bg-gray-50">
              <td className="px-4 py-2">{candidate.name}</td>
              <td className="px-4 py-2">{candidate.rank}</td>
              <td className="px-4 py-2">{candidate.percentile?.toFixed(2)}%</td>
              <td className="px-4 py-2">{candidate.college_name}</td>
              <td className="px-4 py-2">{candidate.pgest_band}</td>
              <td className="px-4 py-2">{candidate.gest_score ?? candidate.total_score}</td>
              <td className="px-4 py-2">{candidate.technical_skills}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
