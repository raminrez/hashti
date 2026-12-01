"use client";

import { Listbox, ListboxItem, ListboxItemIndicator } from "@hashti/react";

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

const toppings = [
  "Basil",
  "Olive",
  "Mushroom",
  "Mozzarella",
  "Prosciutto",
  "Rocket",
  "Parmesan",
  "Pineapple",
  "Anchovy",
  "Jalapeño",
];

export function ListboxDemo() {
  return (
    <Listbox
      aria-label="Toppings"
      defaultValue="basil"
      style={{ maxWidth: 280 }}
    >
      {toppings.map((topping) => (
        <ListboxItem
          key={topping}
          value={topping.toLowerCase()}
          disabled={topping === "Pineapple"}
        >
          {topping}
          <ListboxItemIndicator>
            <Check />
          </ListboxItemIndicator>
        </ListboxItem>
      ))}
    </Listbox>
  );
}
