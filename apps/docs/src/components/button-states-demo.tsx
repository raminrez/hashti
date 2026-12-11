"use client";

import { useState } from "react";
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
  const [saveStatus, setSaveStatus] = useState("");
  const [exportStatus, setExportStatus] = useState("");
  const [persianStatus, setPersianStatus] = useState("");
  const [attemptedExport, setAttemptedExport] = useState(false);

  return (
    <div className="flex flex-wrap items-start gap-3">
      <Button disabled>Disabled</Button>
      <div className="grid justify-items-start gap-1">
        <Button
          onClick={async () => {
            setSaveStatus("");
            await simulateAction();
            setSaveStatus("Changes saved.");
          }}
          pendingAnnouncement="Saving"
          aria-label="Save"
        >
          <ActionLabel idle="Save" pending="Saving" />
        </Button>
        <span role="status">{saveStatus}</span>
      </div>
      <div className="grid justify-items-start gap-1">
        <Button
          variant="secondary"
          onClick={async () => {
            setExportStatus("");
            await simulateAction();
            setExportStatus(
              attemptedExport
                ? "Export ready."
                : "Export failed. Press Export to retry.",
            );
            setAttemptedExport(true);
          }}
          pendingAnnouncement="Exporting"
          aria-label="Export"
        >
          <ActionLabel idle="Export" pending="Exporting" icon="↓" />
        </Button>
        <span role="status">{exportStatus}</span>
      </div>
      <div className="grid justify-items-start gap-1" lang="fa" dir="rtl">
        <Button
          lang="fa"
          variant="tertiary"
          onClick={async () => {
            setPersianStatus("");
            await simulateAction();
            setPersianStatus("تغییرات ذخیره شد.");
          }}
          pendingAnnouncement="در حال ذخیره"
        >
          ذخیره
          <span data-mirror aria-hidden="true">
            →
          </span>
        </Button>
        <span role="status">{persianStatus}</span>
      </div>
      <Button variant="ghost" aria-label="Add item" data-icon-only>
        <span aria-hidden="true">+</span>
      </Button>
    </div>
  );
}
