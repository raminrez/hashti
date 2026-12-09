"use client";

import type { ReactNode } from "react";
import { Button } from "@hashti/react";
import styles from "./button-states-demo.module.css";

function simulateAction() {
  return new Promise<void>((resolve) => setTimeout(resolve, 2000));
}

function ActionLabel({
  idle,
  pending,
  icon,
}: {
  idle: string;
  pending: string;
  icon?: ReactNode;
}) {
  return (
    <span className={styles.label} aria-hidden="true">
      <span data-show="idle">
        {icon}
        {idle}
      </span>
      <span data-show="pending">
        <span data-slot="spinner" />
        {pending}
      </span>
    </span>
  );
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
      <Button
        onClick={simulateAction}
        pendingAnnouncement="Saving"
        aria-label="Save"
      >
        <ActionLabel idle="Save" pending="Saving" />
      </Button>
      <Button
        variant="secondary"
        onClick={simulateAction}
        pendingAnnouncement="Exporting"
        aria-label="Export"
      >
        <ActionLabel idle="Export" pending="Exporting" icon="↓" />
      </Button>
      <Button lang="fa" dir="rtl" variant="tertiary">
        ادامه
        <span data-mirror aria-hidden="true">
          →
        </span>
      </Button>
      <Button variant="ghost" aria-label="Add item" data-icon-only>
        <span aria-hidden="true">+</span>
      </Button>
    </div>
  );
}
