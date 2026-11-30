"use client";

import { Resizable, ResizableHandle, ResizablePanel } from "@hashti/react";

const panelStyle = {
  padding: "0.75rem",
  fontSize: "0.875rem",
} as const;

export function ResizableDemo() {
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <Resizable
        aria-label="Workspace"
        style={{ inlineSize: "100%", maxInlineSize: 640, blockSize: "12rem" }}
      >
        <ResizablePanel
          style={{ ...panelStyle, background: "var(--hashti-layer-02)" }}
        >
          Files
        </ResizablePanel>
        <ResizableHandle aria-label="Resize files" />
        <ResizablePanel
          style={{ ...panelStyle, background: "var(--hashti-layer-01)" }}
        >
          Editor
        </ResizablePanel>
      </Resizable>
      <Resizable
        aria-label="Terminal"
        orientation="vertical"
        style={{ inlineSize: "100%", maxInlineSize: 640, blockSize: "10rem" }}
      >
        <ResizablePanel
          style={{ ...panelStyle, background: "var(--hashti-layer-02)" }}
        >
          Output
        </ResizablePanel>
        <ResizableHandle aria-label="Resize output" />
        <ResizablePanel
          style={{ ...panelStyle, background: "var(--hashti-layer-01)" }}
        >
          Console
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
