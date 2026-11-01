export function MissionIcon({ iconId, size = 20 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (iconId) {
    case 'evangelisation':
      return (
        <svg {...commonProps}>
          <path d="M3 11l14-5v12L3 13v-2z" />
          <path d="M6 14v4a2 2 0 0 0 2 2h1" />
          <path d="M20 8.5a4.5 4.5 0 0 1 0 7" />
        </svg>
      );
    case 'connaissances':
      return (
        <svg {...commonProps}>
          <path d="M12 6.5C10.2 5.2 7.6 4.5 4.5 4.5A2.5 2.5 0 0 0 2 7v11.5c0 .8.7 1.5 1.5 1.5 3.1 0 5.9.7 8.5 2 2.6-1.3 5.4-2 8.5-2 .8 0 1.5-.7 1.5-1.5V7a2.5 2.5 0 0 0-2.5-2.5c-3.1 0-5.7.7-7.5 2z" />
          <path d="M12 6.5V22" />
          <path d="M5.5 9.5h3.5" />
          <path d="M5.5 13h3.5" />
          <path d="M15 9.5h3.5" />
          <path d="M15 13h3.5" />
        </svg>
      );
    case 'prieres':
      return (
        <svg {...commonProps}>
          <path d="M12 13.5l-4.2-4.1a2.8 2.8 0 0 1 4-4l.2.2.2-.2a2.8 2.8 0 0 1 4 4L12 13.5z" />
          <path d="M3 15.5c1.5 3 4.8 5.5 9 5.5s7.5-2.5 9-5.5" />
          <path d="M6.5 19c1.6 1.3 3.4 2 5.5 2s3.9-.7 5.5-2" />
        </svg>
      );
    case 'projets':
    default:
      return (
        <svg {...commonProps}>
          <path d="M3 21h18" />
          <path d="M4 10h16" />
          <path d="M12 3l8 7H4l8-7z" />
          <path d="M6 10v11" />
          <path d="M10 10v11" />
          <path d="M14 10v11" />
          <path d="M18 10v11" />
        </svg>
      );
  }
}
