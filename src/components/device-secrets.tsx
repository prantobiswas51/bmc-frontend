"use client";

import { KeyRound } from "lucide-react";
import { useState, useTransition } from "react";
import {
  resetDeviceClaimCode,
  rotateDeviceSecret,
  viewDeviceSecrets,
  type ActionState,
} from "@/lib/actions";
import { button } from "./styles";
import { SecretValue } from "./ui";

/** Super admin only: read a device's secret and claim code, reset or rotate them. */
export function DeviceSecrets({
  id,
  hardwareId,
  claimed,
}: {
  id: string;
  hardwareId: string;
  claimed: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<ActionState>(null);
  const [pending, start] = useTransition();

  const run = (call: () => Promise<ActionState>, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    start(async () => setResult(await call()));
  };
  const toggle = () => {
    if (open) {
      setOpen(false);
      setResult(null); // never leave secrets on screen
      return;
    }
    setOpen(true);
    run(() => viewDeviceSecrets(id));
  };

  return (
    <div className="inline-block text-left">
      <button
        type="button"
        className={button.ghost}
        aria-expanded={open}
        onClick={toggle}
      >
        <KeyRound className="mr-1 inline h-4 w-4" aria-hidden />
        Secrets
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={`Secrets of ${hardwareId}`}
          className="mt-2 w-80 space-y-2 rounded-2xl border border-line bg-white p-3 shadow-lg"
        >
          <p className="font-mono text-xs text-muted">{hardwareId}</p>
          {pending && <p className="text-sm text-muted">Working…</p>}
          {result?.error && (
            <p role="alert" className="text-sm text-bad">
              {result.error}
            </p>
          )}
          {result?.ok && (
            <>
              {result.secret?.deviceSecret ? (
                <SecretValue
                  label="Device secret"
                  value={result.secret.deviceSecret}
                />
              ) : (
                <p className="text-xs text-muted">
                  Device secret is not stored for this device. Use New device
                  secret to create one that can be read later.
                </p>
              )}
              {result.secret?.claimCode ? (
                <SecretValue
                  label="Claim code"
                  value={result.secret.claimCode}
                />
              ) : (
                <p className="text-xs text-muted">
                  {claimed
                    ? "Claim code was used when the device was claimed."
                    : "No claim code is stored. Reset it to create one."}
                </p>
              )}
              {result.secret?.hotspotPassword && (
                <SecretValue
                  label="Hotspot password"
                  value={result.secret.hotspotPassword}
                />
              )}
            </>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {!claimed && (
              <button
                type="button"
                disabled={pending}
                className={`${button.secondary} py-1 text-xs`}
                onClick={() =>
                  run(
                    () => resetDeviceClaimCode(id),
                    `Reset the claim code of ${hardwareId}? The printed label stops working.`,
                  )
                }
              >
                Reset claim code
              </button>
            )}
            <button
              type="button"
              disabled={pending}
              className={`${button.danger} py-1 text-xs`}
              onClick={() =>
                run(
                  () => rotateDeviceSecret(id),
                  `Create a new device secret for ${hardwareId}? The board stops connecting until it is flashed with the new one.`,
                )
              }
            >
              New device secret
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
