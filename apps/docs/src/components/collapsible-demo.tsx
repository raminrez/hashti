"use client";

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@hashti/react";

export function CollapsibleDemo() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 480 }}>
      <Collapsible>
        <CollapsibleTrigger>What is the refund policy?</CollapsibleTrigger>
        <CollapsiblePanel>
          Full refunds within 30 days of delivery, no questions asked.
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible disabled>
        <CollapsibleTrigger>Unavailable question</CollapsibleTrigger>
        <CollapsiblePanel>
          This answer is unavailable while disabled.
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
