"use client";

import type { ComponentPropsWithoutRef } from "react";
import { promptInstall, useInstallState } from "./install-store";

/** Text button for the footer. Renders nothing when installing is not possible. Needs <InstallPrompt /> mounted for the iOS sheet. */
export function InstallButton({
  children = "Instalar app",
  ...props
}: Omit<ComponentPropsWithoutRef<"button">, "onClick" | "type">) {
  const { canInstall } = useInstallState();
  if (!canInstall) return null;
  return (
    <button type="button" onClick={() => void promptInstall()} {...props}>
      {children}
    </button>
  );
}
