// U harfi: sağ kolu pistten kalkan bir uçuş yoluna döner.
export function Logo({ yazi = true }) {
  return (
    <span className="logo">
      <svg className="logo-isaret" viewBox="0 0 46 40" aria-hidden="true">
        <path
          d="M8 5v15a11 11 0 0 0 22 0v-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="butt"
        />
        <path d="M30 17 41 6" fill="none" stroke="var(--kirmizi)" strokeWidth="7" strokeLinecap="butt" />
      </svg>
      {yazi ? <span className="logo-yazi">UÇOKDER</span> : null}
    </span>
  );
}
