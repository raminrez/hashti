"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Theme,
} from "@hashti/react";

const cities = [
  { id: "tehran", en: "Tehran", fa: "تهران" },
  { id: "shiraz", en: "Shiraz", fa: "شیراز" },
  { id: "isfahan", en: "Isfahan", fa: "اصفهان" },
  { id: "tabriz", en: "Tabriz", fa: "تبریز" },
];

export function SillSelectDemo() {
  const [persian, setPersian] = useState(false);
  const [dark, setDark] = useState(false);
  const [density, setDensity] = useState("balanced");
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState<string | null>("tehran");
  const lang = persian ? "fa" : "en";

  return (
    <div className="my-4 grid gap-4">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <label>
          <input
            type="checkbox"
            checked={persian}
            onChange={(event) => setPersian(event.currentTarget.checked)}
          />{" "}
          Persian (RTL)
        </label>
        <label>
          <input
            type="checkbox"
            checked={dark}
            onChange={(event) => setDark(event.currentTarget.checked)}
          />{" "}
          Dark
        </label>
        <label>
          <input
            type="checkbox"
            checked={disabled}
            onChange={(event) => setDisabled(event.currentTarget.checked)}
          />{" "}
          Disabled
        </label>
        <label>
          Density{" "}
          <select
            value={density}
            onChange={(event) => setDensity(event.currentTarget.value)}
          >
            <option value="compact">Compact</option>
            <option value="balanced">Balanced</option>
            <option value="comfortable">Comfortable</option>
          </select>
        </label>
      </div>
      <Theme
        theme={dark ? "dark" : "light"}
        lang={lang}
        dir={persian ? "rtl" : "ltr"}
        data-sill-framework="react"
        data-density={density}
        className="rounded-lg p-4"
      >
        <form
          className="grid max-w-xs gap-2"
          onReset={() => setValue("tehran")}
        >
          <Select
            key={lang}
            itemToLabel={(id) =>
              cities.find((city) => city.id === id)?.[lang] ?? id
            }
            name="city"
            value={value}
            disabled={disabled}
            onValueChange={(next) => setValue(next)}
          >
            <SelectLabel>{persian ? "شهر" : "City"}</SelectLabel>
            <SelectTrigger>
              <SelectValue />
              <span aria-hidden="true">⌄</span>
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem
                  key={city.id}
                  value={city.id}
                  label={city[lang]}
                  disabled={city.id === "isfahan"}
                >
                  {city[lang]}
                  <SelectItemIndicator>
                    <svg
                      viewBox="0 0 16 16"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button type="reset" className="justify-self-start underline">
            {persian ? "بازنشانی" : "Reset"}
          </button>
        </form>
      </Theme>
    </div>
  );
}
