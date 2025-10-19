import React, { useState } from "react";
import { doc, setDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function SaveButton({ result }) {
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      // Save in 'pitches' collection
      await addDoc(collection(db, "pitches"), {
        createdAt: serverTimestamp(),
        result,
      });
      alert("Saved to Firestore!");
    } catch (e) {
      console.error(e);
      alert("Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <button onClick={save} className="ml-auto px-3 py-1 bg-green-500 text-white rounded">
      {saving ? "Saving..." : "Save"}
    </button>
  );
}
