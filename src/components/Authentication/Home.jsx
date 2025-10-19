import React, { useState } from "react";

export default function IdeaForm({ onGenerate }) {
  const [idea, setIdea] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("short");

  

  const submit = (e) => {
    e.preventDefault();

    if (!idea.trim()) return alert("Please enter your startup idea");
    onGenerate({ idea: idea.trim(), tone, length });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white p-6 rounded-lg shadow space-y-4 w-full max-w-2xl"
    >
      <h3 className="text-xl font-bold">Describe your idea</h3>
      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="E.g. A marketplace for renting musical instruments with doorstep pickup..."
        className="w-full h-36 p-3 border rounded"
      />
      <div className="flex gap-3">
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="professional">Professional</option>
          <option value="casual">Casual</option>
          <option value="playful">Playful</option>
          <option value="investor">Investor-ready</option>
        </select>
        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="short">Short</option>
          <option value="medium">Medium</option>
          <option value="long">Detailed</option>
        </select>
        <button
          type="submit"
          className="ml-auto bg-indigo-600 text-white px-4 rounded"
        >
          Generate
        </button>
      </div>
    </form>
  );
}
