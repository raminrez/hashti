"use client";

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@hashti/react";

export function SliderDemo() {
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <Slider defaultValue={60} aria-label="Volume">
        <SliderValue />
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <Slider defaultValue={40} disabled aria-label="Muted level">
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}

export function SliderVerticalDemo() {
  return (
    <div style={{ display: "flex", gap: "1.5rem" }}>
      {[
        { label: "Red", value: 80 },
        { label: "Green", value: 45 },
        { label: "Blue", value: 20 },
      ].map((channel) => (
        <Slider
          key={channel.label}
          defaultValue={channel.value}
          orientation="vertical"
          aria-label={`${channel.label} channel`}
        >
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb />
            </SliderTrack>
          </SliderControl>
        </Slider>
      ))}
    </div>
  );
}
