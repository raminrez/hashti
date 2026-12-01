"use client";

import type { ComponentProps } from "react";
import { join } from "@hashti/utils";
import { Separator as UiSeparator } from "@ui-sdk/react/separator";

function Separator({
  className,
  ...props
}: ComponentProps<typeof UiSeparator>) {
  return (
    <UiSeparator className={join("hashti-separator", className)} {...props} />
  );
}

export { Separator };
