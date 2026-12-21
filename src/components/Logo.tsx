import logo from "../../brand/logo-geometry.json";

type Variant = keyof typeof logo.lockups;

/** Logo vectoriel, coloré par `currentColor` (ex. className="text-gold"). Tracés : brand/logo-geometry.json */
export function Logo({ variant = "stacked", className }: { variant?: Variant; className?: string }) {
  const { viewBox, parts } = logo.lockups[variant];
  return (
    <svg viewBox={viewBox} className={className} fill="currentColor" fillRule="evenodd" role="img" aria-label="Must Construction">
      {parts.map((p) => (
        <path key={p.path} d={logo.paths[p.path as keyof typeof logo.paths]} transform={p.transform} />
      ))}
    </svg>
  );
}
