import { useState } from "react";
import Header from "./components/Header.jsx";
import SearchInput from "./components/SearchInput.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import BriefDisplay from "./components/BriefDisplay.jsx";

export default function App() {
  const [brief, setBrief] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [firmName, setFirmName] = useState("");

  async function handleSearch(name) {
    setFirmName(name);
    setLoading(true);
    setError(null);
    setBrief(null);

    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firmName: name }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate brief.");
      }
      setBrief(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setBrief(null);
    setError(null);
    setFirmName("");
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8">
        {!loading && !brief && (
          <SearchInput onSearch={handleSearch} disabled={loading} />
        )}
        {loading && <LoadingState firmName={firmName} />}
        {error && !loading && (
          <ErrorMessage message={error} onRetry={() => handleSearch(firmName)} />
        )}
        {brief && !loading && (
          <BriefDisplay brief={brief} firmName={firmName} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}
