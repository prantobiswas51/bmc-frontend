"use client";

import { useTransition } from "react";
import { dismissReleased } from "@/lib/actions";
import { button, card } from "./styles";
import { SecretValue } from "./ui";

/** Shown on the Devices page right after a device was removed. */
export function ReleasedNotice({ claimCode }: { claimCode: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <div className={`${card} space-y-3`} role="status">
      <p className="text-sm">
        Device removed. Copy this new claim code for whoever claims it next; it
        is only shown here for a short while.
      </p>
      <SecretValue label="New claim code" value={claimCode} />
      <button
        type="button"
        disabled={pending}
        className={button.secondary}
        onClick={() => startTransition(() => dismissReleased())}
      >
        Done
      </button>
    </div>
  );
}
