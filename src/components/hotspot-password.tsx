"use client";

import { Wifi } from "lucide-react";
import { useState, useTransition } from "react";
import { getHotspotPassword } from "@/lib/actions";
import { button, card, cardTitle } from "./styles";
import { SecretValue } from "./ui";

/** The password of the device's own Wi-Fi, for when the label is lost. */
export function HotspotPassword({
  deviceId,
  network,
}: {
  deviceId: string;
  network: string;
}) {
  const [result, setResult] = useState<{
    password?: string | null;
    error?: string;
  }>();
  const [pending, startTransition] = useTransition();

  return (
    <section className={`${card} space-y-3`} aria-labelledby="hotspot-title">
      <h2 id="hotspot-title" className={cardTitle}>
        Hotspot password
      </h2>
      <p className="text-sm text-muted">
        To set up Wi-Fi or use this device without a router, join the network{" "}
        <span className="font-mono text-ink">{network}</span>. The password is
        also on the label.
      </p>
      {result?.password ? (
        <div className="space-y-2">
          <SecretValue label="Password" value={result.password} />
          <button
            type="button"
            className={button.ghost}
            onClick={() => setResult(undefined)}
          >
            Hide
          </button>
        </div>
      ) : (
        <button
          type="button"
          className={button.secondary}
          disabled={pending}
          onClick={() =>
            startTransition(async () =>
              setResult(await getHotspotPassword(deviceId)),
            )
          }
        >
          <Wifi className="h-4 w-4" aria-hidden />
          {pending ? "Loading…" : "Show password"}
        </button>
      )}
      {result && !result.error && !result.password && (
        <p className="text-sm text-muted" role="status">
          No password is saved for this device. Check its label or manual.
        </p>
      )}
      {result?.error && (
        <p role="alert" className="text-sm text-bad">
          {result.error}
        </p>
      )}
    </section>
  );
}
