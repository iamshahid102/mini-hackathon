import React, { useState } from "react";

export default function Generator({ user }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const generate = async ({ idea, tone, length }) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, tone, length, userId: user?.uid || null }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <IdeaForm onGenerate={generate} />
      {loading && <div className="text-gray-500">Generating... ⚡</div>}
      {result && <ResultCard result={result} />}
    </div>
  );
}
