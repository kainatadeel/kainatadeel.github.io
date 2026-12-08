type SignatureLogoProps = {
  className?: string;
  animated?: boolean;
};

/** Custom KA signature with recognizable K arms and a lower stroke that carries into the A. */
export default function SignatureLogo({ className = "", animated = false }: SignatureLogoProps) {
  return (
    <svg
      className={`signature-logo ${animated ? "signature-draw" : ""} ${className}`.trim()}
      viewBox="0 0 420 230"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="signature-stroke stroke-k" pathLength="1" d="M68 22C66 65 65 105 61 143C59 165 57 185 53 201" />
      <path className="signature-stroke stroke-k-upper" pathLength="1" d="M65 114C94 94 130 68 164 49C178 41 184 47 178 59C166 78 142 98 119 115" />
      <path className="signature-stroke stroke-k-lower" pathLength="1" d="M65 114C94 133 123 154 152 175C169 188 183 177 198 164" />
      <path className="signature-stroke stroke-a" pathLength="1" d="M198 164C215 121 245 70 259 27C263 13 269 32 274 47C291 98 308 146 324 174" />
      <path className="signature-stroke stroke-crossbar" pathLength="1" d="M198 164C230 151 263 145 294 149C309 151 320 158 327 168" />
      <path className="signature-stroke stroke-finish" pathLength="1" d="M324 174C345 161 367 140 383 128C395 119 405 122 400 133C394 146 373 157 351 163C333 168 314 167 299 161" />
    </svg>
  );
}
