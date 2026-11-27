import axios from "axios";

export async function applyFilterPrompt(prompt) {
  const res = await axios.post("/api/assistant/filter", { prompt });
  return res.data; // Example: { preview: "Filter preview text", filters: {...} }
}

export async function exportCandidatesCSV(filters) {
  const res = await axios.post("/api/assistant/export", filters, {
    responseType: 'blob'
  });
  return res.data;
}
