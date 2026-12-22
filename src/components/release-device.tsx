"use client";

import { useState, useTransition } from "react";
import { releaseDevice, type ActionState } from "@/lib/actions";
import { button } from "./styles";

/** Owner: remove the device from the organization, then land on the Devices page. */
export function ReleaseDevice({ deviceId }: { deviceId: string }) {
  const [result, setResult] = useState<ActionState>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={pending}
        className={button.danger}
        onClick={() => {
          if (
            window.confirm(
              "Remove this device? Everyone loses access and its settings are cleared.",
            )
          ) {
            startTransition(async () =>
              setResult(await releaseDevice(deviceId)),
            );
          }
        }}
      >
        {pending ? "Removing…" : "Remove device"}
      </button>
      {result?.error && (
        <p role="alert" className="text-sm text-bad">
          {result.error}
        </p>
      )}
    </div>
  );
}
