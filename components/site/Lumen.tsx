// Lumen, drawn as in the iOS app (LumenBody and LumenBodyShape, 10-unit box).
// The gradients live once in <LumenDefs />, rendered by the root layout.

const BODY = "M0 5.2 C0 2.328 2.2385 0 5 0 C7.7615 0 10 2.328 10 5.2 C10 7.851 7.8958 10 5.3 10 L4.7 10 C2.1042 10 0 7.851 0 5.2 Z";

const EYES = { rest: [4.5, 0.9], up: [3.45, 0.9], peek: [4.7, 0.9] } as const;

export function LumenDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <linearGradient id="lmBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFCF5" />
          <stop offset="0.45" stopColor="#FBF3E2" />
          <stop offset="1" stopColor="#F2D29A" />
        </linearGradient>
        <linearGradient id="lmGolden" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6DC" />
          <stop offset="0.5" stopColor="#FFD970" />
          <stop offset="1" stopColor="#FFB447" />
        </linearGradient>
        <radialGradient id="lmWarm" cx="0.82" cy="0.52" r="0.3">
          <stop offset="0" stopColor="#FAD28C" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FAD28C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lmEmber" cx="0" cy="0" r="1" gradientTransform="translate(0.5 0.9) scale(0.34 0.26)">
          <stop offset="0" stopColor="#E85C40" stopOpacity="0.9" />
          <stop offset="1" stopColor="#E85C40" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lmGold" cx="0" cy="0" r="1" gradientTransform="translate(0.5 0.76) scale(0.6 0.48)">
          <stop offset="0" stopColor="#F6B84C" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F6B84C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lmShade" x1="0" y1="0.82" x2="0" y2="1">
          <stop offset="0" stopColor="#783214" stopOpacity="0" />
          <stop offset="1" stopColor="#783214" stopOpacity="0.14" />
        </linearGradient>
        <filter id="lmBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
      </defs>
    </svg>
  );
}

type LumenProps = {
  size?: number;
  eyes?: keyof typeof EYES;
  glow?: boolean;
  golden?: boolean;
  label?: string;
  className?: string;
};

export function Lumen({ size = 32, eyes = "rest", glow = true, golden = false, label, className = "" }: LumenProps) {
  const [ey, ry] = EYES[eyes];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" className={`block shrink-0 overflow-visible ${className}`} {...a11y}>
      {glow && <path d={BODY} transform="translate(0.5 1.2) scale(0.9)" fill="#F6B84C" fillOpacity="0.45" filter="url(#lmBlur)" />}
      {golden ? (
        <path d={BODY} fill="url(#lmGolden)" />
      ) : (
        ["lmBody", "lmWarm", "lmEmber", "lmGold", "lmShade"].map((g) => <path key={g} d={BODY} fill={`url(#${g})`} />)
      )}
      <ellipse cx="3.7" cy={ey} rx="0.65" ry={ry} fill="#0B0F2A" />
      <ellipse cx="6.25" cy={ey} rx="0.65" ry={ry} fill="#0B0F2A" />
    </svg>
  );
}
