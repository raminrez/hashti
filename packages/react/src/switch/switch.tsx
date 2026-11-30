"use client";

import type { ComponentProps } from "react";
import { join } from "@hashti/utils";
import {
  Switch as UiSwitch,
  SwitchThumb as UiSwitchThumb,
} from "@ui-sdk/react/switch";

type SwitchSize = "sm" | "md";

interface SwitchProps extends ComponentProps<typeof UiSwitch> {
  size?: SwitchSize;
}

function Switch({ size, className, ...props }: SwitchProps) {
  return (
    <UiSwitch
      data-size={size}
      {...props}
      className={join("hashti-switch", className)}
    />
  );
}

function SwitchThumb({
  className,
  ...props
}: ComponentProps<typeof UiSwitchThumb>) {
  return (
    <UiSwitchThumb
      {...props}
      className={join("hashti-switch__thumb", className)}
    />
  );
}

export { Switch, SwitchThumb };
