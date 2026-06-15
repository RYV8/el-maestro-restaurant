export default function RootLoading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-[var(--color-canvas)]"
      role="status"
      aria-live="polite"
      aria-label="Chargement"
    >
      <span className="font-display text-xl text-[var(--color-muted-stronger)]">Chargement...</span>
    </div>
  );
}
