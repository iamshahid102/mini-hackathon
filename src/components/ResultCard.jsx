import React from "react";
import SaveButton from "./SaveButton";

export default function ResultCard({ result }) {
  return (
    <div className="w-full max-w-2xl bg-white p-6 rounded shadow space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold">{result.name}</h2>
          <p className="text-indigo-600 font-medium">{result.tagline}</p>
        </div>
        <div className="text-sm text-gray-500">Audience: {result.audience}</div>
      </div>

      <div>
        <h3 className="font-semibold">Pitch</h3>
        <p className="mt-1">{result.pitch}</p>
      </div>

      <div>
        <h3 className="font-semibold">Landing Page Content</h3>
        <div className="mt-1 prose max-w-none">
          {/* assume landingContent is markdown or HTML safe; otherwise sanitize */}
          <div dangerouslySetInnerHTML={{ __html: result.landingContent }} />
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={() => navigator.clipboard.writeText(JSON.stringify(result, null, 2))} className="px-3 py-1 border rounded">Copy JSON</button>
        <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(JSON.stringify(result, null, 2))}`} download="pitch.json" className="px-3 py-1 border rounded">Download</a>
        <SaveButton result={result} />
      </div>
    </div>
  );
}
