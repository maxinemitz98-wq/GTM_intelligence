import { useState } from "react";

export default function SearchInput({ onSearch, disabled }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  }

  return (
    <div className="flex flex-col items-center pt-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-semibold text-slate-900">
          Research a law firm
        </h2>
        <p className="mt-2 text-slate-500">
          Enter a firm name to generate a structured sales intelligence brief
        </p>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <div className="flex gap-3">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. Linklaters, Cleary Gottlieb, Bird & Bird"
            disabled={disabled}
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400 shadow-sm transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
          >
            Generate Brief
          </button>
        </div>
      </form>
    </div>
  );
}
