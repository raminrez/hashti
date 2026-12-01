"use client";

import { Button } from "@hashti/react";

export function ButtonStatesDemo() {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Button disabled>Disabled</Button>
      <Button onClick={() => new Promise((r) => setTimeout(r, 2000))}>
        Save (pending for 2s)
      </Button>
    </div>
  );
}
