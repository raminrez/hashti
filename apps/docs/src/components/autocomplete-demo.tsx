"use client";

import { useState } from "react";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
} from "@hashti/react";

const cities = [
  "Amsterdam",
  "Barcelona",
  "Berlin",
  "Copenhagen",
  "Lisbon",
  "Paris",
  "Prague",
  "Rome",
  "Stockholm",
  "Vienna",
];

export function AutocompleteDemo() {
  // ui-sdk filters its `items` data; manual children filter here, so the
  // suggestions narrow while you type.
  const [query, setQuery] = useState("");
  const matches = cities.filter((c) =>
    query ? c.toLowerCase().includes(query.toLowerCase()) : true,
  );
  // The root renders no element, so the width lives on a wrapping div.
  return (
    <div style={{ maxWidth: 320 }}>
      <Autocomplete onValueChange={setQuery}>
        <AutocompleteLabel>City</AutocompleteLabel>
        <AutocompleteInput placeholder="Start typing a city…" />
        <AutocompleteContent>
          <AutocompleteList>
            {matches.map((c) => (
              <AutocompleteItem key={c} value={c} disabled={c === "Vienna"}>
                {c}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
          <AutocompleteEmpty>No city matches.</AutocompleteEmpty>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}
