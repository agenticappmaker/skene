// Greek key (meander) divider — pure CSS via the .meander class.
// Used between sections instead of generic horizontal rules.

export default function Meander({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`meander text-marble-500 mx-auto max-w-3xl ${className}`}
    />
  );
}
