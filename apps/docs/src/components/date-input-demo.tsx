"use client";

import { Field, FieldError, FieldLabel } from "@hashti/react";
import { DateInput } from "@hashti/react";

export function DateInputDemo() {
  return (
    <form
      style={{ display: "grid", gap: 16, maxWidth: 220 }}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field name="delivery-date">
        <FieldLabel>Delivery date</FieldLabel>
        <DateInput required />
      </Field>
      <Field name="archive-date">
        <FieldLabel>Archive date</FieldLabel>
        <DateInput disabled defaultValue="2026-01-01" />
      </Field>
      <Field name="ship-date" invalid>
        <FieldLabel>Ship date</FieldLabel>
        <DateInput defaultValue="2026-02-01" />
        <FieldError>Pick a weekday, not a weekend day.</FieldError>
      </Field>
    </form>
  );
}
