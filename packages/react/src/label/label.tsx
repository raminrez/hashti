"use client";

import type { ComponentProps } from "react";
import { join } from "@hashti/utils";
import { Label as UILabel } from "@ui-sdk/react/label";

function Label({ className, ...props }: ComponentProps<typeof UILabel>) {
  return <UILabel className={join("hashti-label", className)} {...props} />;
}

export { Label };
