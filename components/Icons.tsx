type P = { className?: string };

export const PhoneIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
    <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
  </svg>
);

export const EnvelopeIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
    <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
  </svg>
);

export const MarkerIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 384 512" aria-hidden="true">
    <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
  </svg>
);

export const FacebookIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 320 512" aria-hidden="true">
    <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
  </svg>
);

export const YoutubeIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 576 512" aria-hidden="true">
    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
  </svg>
);

export const ArrowRightIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 448 512" aria-hidden="true">
    <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
  </svg>
);

/* Stroke icons (the original uses an icon font for these) */
const Stroke = ({ className, children }: P & { children: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <Stroke className={className}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" strokeWidth={2.2} />
    <circle cx="12" cy="12" r="4.3" strokeWidth={2.2} />
    <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
  </Stroke>
);

export const StethoscopeIcon = ({ className }: P) => (
  <Stroke className={className}>
    <path d="M5 2.5H4a1 1 0 0 0-1 1V8a5 5 0 0 0 10 0V3.5a1 1 0 0 0-1-1h-1" />
    <path d="M8 13v1.5a6 6 0 0 0 12 0V12" />
    <circle cx="20" cy="10" r="2" />
  </Stroke>
);

export const ThumbsUpIcon = ({ className }: P) => (
  <Stroke className={className}>
    <path d="M7 10v11" />
    <path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 7A2 2 0 0 1 17.5 21H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z" />
  </Stroke>
);

export const DoctorIcon = ({ className }: P) => (
  <Stroke className={className}>
    <circle cx="12" cy="7" r="4" />
    <path d="M4 22v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
    <path d="M9 14.3v3.2a1.5 1.5 0 1 0 0 .1" />
    <path d="M15 14.3V17a2 2 0 0 1-2 2" />
    <path d="M17 19a2 2 0 0 1-2-2" />
  </Stroke>
);

export const StarIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
  </svg>
);

export const EyeIcon = ({ className }: P) => (
  <Stroke className={className}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v1.5M5 4.5l1 1.2M19 4.5l-1 1.2" />
  </Stroke>
);

export const TargetIcon = ({ className }: P) => (
  <Stroke className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <path d="M13.5 10.5 21 3M17 3h4v4" />
  </Stroke>
);

export const CaretRightIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 192 512" aria-hidden="true">
    <path d="M0 384.662V127.338c0-17.818 21.543-26.741 34.142-14.142l128.662 128.662c7.81 7.81 7.81 20.474 0 28.284L34.142 398.804C21.543 411.404 0 402.48 0 384.662z" />
  </svg>
);
