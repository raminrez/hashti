"use client";

import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@hashti/react";

const presets = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#0ea5e9",
  "#6366f1",
  "#a855f7",
];

export function ColorPickerDemo() {
  return (
    <div style={{ display: "grid", gap: "2rem" }}>
      <ColorPicker aria-label="Brand color" defaultValue="#0ea5e9">
        <ColorPickerArea>
          <ColorPickerAreaThumb />
        </ColorPickerArea>
        <ColorPickerSlider channel="hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
        <ColorPickerInput aria-label="Hex" />
        <ColorPickerSwatches aria-label="Presets">
          {presets.map((preset) => (
            <ColorPickerSwatchItem key={preset} value={preset} />
          ))}
        </ColorPickerSwatches>
      </ColorPicker>
      <ColorPicker aria-label="Locked color" defaultValue="#a855f7" disabled>
        <ColorPickerArea>
          <ColorPickerAreaThumb />
        </ColorPickerArea>
        <ColorPickerSlider channel="hue">
          <ColorPickerSliderThumb />
        </ColorPickerSlider>
        <ColorPickerInput aria-label="Hex" />
      </ColorPicker>
    </div>
  );
}
