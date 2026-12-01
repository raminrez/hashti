"use client";

import { Field, FieldError, FieldLabel } from "@hashti/react";
import { TimeInput } from "@hashti/react";

export function TimeInputDemo() {
  return (
    <form
      style={{ display: "grid", gap: 16, maxWidth: 220 }}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field name="reminder-time">
        <FieldLabel>Reminder time</FieldLabel>
        <TimeInput required />
      </Field>
      <Field name="maintenance-window">
        <FieldLabel>Maintenance window</FieldLabel>
        <TimeInput disabled defaultValue="02:30" />
      </Field>
      <Field name="cutoff-time" invalid>
        <FieldLabel>Cutoff time</FieldLabel>
        <TimeInput defaultValue="09:00" />
        <FieldError>Pick a time after 17:00.</FieldError>
      </Field>
    </form>
  );
}
