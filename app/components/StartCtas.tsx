"use client";

import { useState } from "react";

/** Dummy calls to action: they only show a note until real store and extension links exist. */
export function StartCtas() {
  const [note, setNote] = useState("");

  return (
    <div className="cta-row">
      <button
        type="button"
        className="cta cta--solid"
        onClick={() => setNote("Demo build. The extension link goes live at launch.")}
      >
        Install the extension
      </button>
      <button
        type="button"
        className="cta"
        onClick={() => setNote("Demo build. The web app opens here once it ships.")}
      >
        Open the web app
      </button>
      <p className="cta-note" role="status">
        {note}
      </p>
    </div>
  );
}
