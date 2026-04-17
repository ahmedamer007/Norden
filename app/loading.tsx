export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-[rgb(var(--background))]">
      <div
        className="h-9 w-9 animate-spin rounded-full border-2 border-[rgb(var(--border))] border-t-[rgb(var(--accent-cyan))]"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
