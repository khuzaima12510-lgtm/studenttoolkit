interface AdSlotProps {
  /** Reserved height in px to prevent layout shift while the ad loads */
  minHeight?: number;
  label?: string;
  className?: string;
}

/**
 * Placeholder ad container. Reserves space up front (fixes CLS) so that
 * swapping in a real <ins class="adsbygoogle"> unit later is a drop-in change.
 * Wire this up to AdSense once NEXT_PUBLIC_ADSENSE_CLIENT is configured.
 */
export default function AdSlot({ minHeight = 100, label = "Advertisement", className = "" }: AdSlotProps) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  if (!adsenseClient) {
    // Dev/placeholder state — visually distinct so it's obvious this is not content.
    return (
      <div
        style={{ minHeight }}
        className={`w-full flex items-center justify-center rounded-2xl border border-dashed border-border-strong bg-mint/40 text-[11px] uppercase tracking-wide text-muted ${className}`}
        aria-hidden="true"
      >
        {label}
      </div>
    );
  }

  return (
    <div style={{ minHeight }} className={`w-full overflow-hidden ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseClient}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
