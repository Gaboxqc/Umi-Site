// The project logo (Gabox's zigzag), drawn in the logo purple.
export function Logo({ width, height }: { width: number; height: number }) {
  return (
    <svg aria-hidden='true' width={width} height={height} viewBox='0 0 668 1191' fill='none'>
      <path
        d='M309.378 234.678L576.72 35.0002L35.002 851.228L633.002 364.294L35.002 1156'
        strokeWidth='70'
        strokeLinecap='round'
        strokeLinejoin='round'
        stroke='#A98BFF'
      />
    </svg>
  )
}

export function GitHubIcon({ size }: { size: number }) {
  return (
    <svg
      aria-hidden='true'
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21' />
    </svg>
  )
}

export const GITHUB_URL = 'https://github.com/Gaboxqc/Umi'
