export function TusharSahuMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 512 256"
      aria-label="TS"
      {...props}
    >
      {/* T */}
      <rect x="0" y="0" width="224" height="64" fill="currentColor" />
      <rect x="80" y="64" width="64" height="192" fill="currentColor" />
      {/* S */}
      <rect x="288" y="0" width="224" height="64" fill="currentColor" />
      <rect x="288" y="64" width="64" height="64" fill="currentColor" />
      <rect x="352" y="96" width="128" height="64" fill="currentColor" />
      <rect x="448" y="128" width="64" height="64" fill="currentColor" />
      <rect x="288" y="192" width="224" height="64" fill="currentColor" />
    </svg>
  )
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 256"><rect x="0" y="0" width="224" height="64" fill="currentColor"/><rect x="80" y="64" width="64" height="192" fill="currentColor"/><rect x="288" y="0" width="224" height="64" fill="currentColor"/><rect x="288" y="64" width="64" height="64" fill="currentColor"/><rect x="352" y="96" width="128" height="64" fill="currentColor"/><rect x="448" y="128" width="64" height="64" fill="currentColor"/><rect x="288" y="192" width="224" height="64" fill="currentColor"/></svg>`
}
