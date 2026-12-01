"use client";

import {
  Field,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@hashti/react";

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="m4 6 4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="m3.5 8.5 3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const timezones = [
  "UTC−08:00 — Anchorage",
  "UTC−08:00 — Los Angeles",
  "UTC−07:00 — Denver",
  "UTC−06:00 — Chicago",
  "UTC−06:00 — Mexico City",
  "UTC−05:00 — New York",
  "UTC−05:00 — Toronto",
  "UTC−04:00 — Santiago",
  "UTC−03:00 — São Paulo",
  "UTC−03:00 — Buenos Aires",
  "UTC±00:00 — Accra",
  "UTC±00:00 — London",
  "UTC+01:00 — Berlin",
  "UTC+01:00 — Lagos",
  "UTC+02:00 — Cairo",
  "UTC+03:00 — Istanbul",
  "UTC+04:00 — Dubai",
  "UTC+05:30 — Mumbai",
  "UTC+07:00 — Bangkok",
  "UTC+08:00 — Singapore",
  "UTC+08:00 — Shanghai",
  "UTC+09:00 — Tokyo",
  "UTC+10:00 — Sydney",
  "UTC+12:00 — Auckland",
];

export function SelectDemo() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <Select items={["Viewer", "Editor", "Admin"]} defaultValue="Editor">
        <SelectLabel>Role</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <Chevron />
        </SelectTrigger>
        <SelectContent>
          {["Viewer", "Editor", "Admin"].map((role) => (
            <SelectItem key={role} value={role}>
              {role}
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select placeholder="Choose a plan">
        <SelectLabel>Plan</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <Chevron />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">
            Free
            <SelectItemIndicator>
              <Check />
            </SelectItemIndicator>
          </SelectItem>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Contact sales</SelectGroupLabel>
            <SelectItem value="enterprise">
              Enterprise
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select
        items={["Viewer", "Editor", "Admin"]}
        defaultValue="Editor"
        disabled
      >
        <SelectLabel>Disabled</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <Chevron />
        </SelectTrigger>
        <SelectContent>
          {["Viewer", "Editor", "Admin"].map((role) => (
            <SelectItem key={role} value={role}>
              {role}
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select placeholder="Choose a region">
        <SelectLabel>Region</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <Chevron />
        </SelectTrigger>
        <SelectContent>
          {["North", "South", "East", "West"].map((region) => (
            <SelectItem
              key={region}
              value={region}
              disabled={region === "South"}
            >
              {region}
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Field invalid>
        <FieldLabel>Environment</FieldLabel>
        <Select placeholder="Pick an environment">
          <SelectTrigger>
            <SelectValue />
            <Chevron />
          </SelectTrigger>
          <SelectContent>
            {["Production", "Staging", "Development"].map((env) => (
              <SelectItem key={env} value={env}>
                {env}
                <SelectItemIndicator>
                  <Check />
                </SelectItemIndicator>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>Choose an environment.</FieldError>
      </Field>
      <Select placeholder="Choose a timezone">
        <SelectLabel>Timezone</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <Chevron />
        </SelectTrigger>
        <SelectContent>
          {timezones.map((zone) => (
            <SelectItem key={zone} value={zone}>
              {zone}
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
