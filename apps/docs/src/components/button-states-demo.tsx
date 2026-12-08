"use client";

import { Button } from "@hashti/react";

function simulateAction() {
  return new Promise<void>((resolve) => setTimeout(resolve, 2000));
}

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
      <Button onClick={simulateAction} pendingAnnouncement="Saving">
        Save
      </Button>
      <Button variant="primary">Primary hover</Button>
      <Button variant="danger">Danger hover</Button>
      <Button
        variant="secondary"
        onClick={simulateAction}
        pendingAnnouncement="Exporting"
      >
        <span data-show="idle" aria-hidden="true">
          ↓
        </span>
        <span data-show="pending" aria-hidden="true">
          …
        </span>
        Export
      </Button>
      <Button lang="fa" dir="rtl" variant="tertiary">
        ادامه
        <span data-mirror aria-hidden="true">
          →
        </span>
      </Button>
      <Button variant="ghost" aria-label="Add item" data-icon-only size="sm">
        <span aria-hidden="true">+</span>
      </Button>
      <Button variant="ghost" aria-label="Add item" data-icon-only size="md">
        <span aria-hidden="true">+</span>
      </Button>
      <Button variant="ghost" aria-label="Add item" data-icon-only size="lg">
        <span aria-hidden="true">+</span>
      </Button>
    </div>
  );
}
