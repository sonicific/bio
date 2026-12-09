import React from 'react';
import { ChannelIconType } from '@/lib/mintify-data';

export function YouTubeBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function YouTubeCardBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
      <path d="M10 9l5.5 3-5.5 3V9z" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function TikTokBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#25F4EE"
        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
        transform="translate(-0.7, -0.5)"
      />
      <path
        fill="#FE2C55"
        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
        transform="translate(0.7, 0.5)"
      />
      <path
        className="fill-[#181D1A] dark:fill-[#DFE4DF]"
        d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
      />
    </svg>
  );
}

export function InstagramBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="ig-social-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ig-social-grad)"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
      />
    </svg>
  );
}

export function WebsiteGlobeBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="web-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" stroke="url(#web-grad)" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="url(#web-grad)" strokeWidth="1.8" />
      <path d="M2.5 12h19" stroke="url(#web-grad)" strokeWidth="1.8" />
    </svg>
  );
}

export function ContactMailBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mail-grad" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      <rect x="2" y="4" width="20" height="16" rx="3.5" fill="url(#mail-grad)" />
      <path
        d="M4.5 7l7.5 5.5L19.5 7"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShopeeBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.5 7V5.8C8.5 3.9 10.1 2.5 12 2.5s3.5 1.4 3.5 3.3V7"
        stroke="#EE4D2D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="4" y="7" width="16" height="14" rx="3" fill="#EE4D2D" />
      <path
        d="M14.3 11.4c-.3-.7-1.1-1.1-2.1-1.1-1.2 0-2 .6-2 1.4 0 .9.8 1.2 2.1 1.5 1.5.3 2.5.9 2.5 2.2 0 1.4-1.2 2.3-2.9 2.3-1.4 0-2.5-.5-3.1-1.4"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TelegramBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#229ED9" />
      <path
        d="M16.9 7.8l-1.9 9.1c-.14.64-.52.8-1.05.5l-2.9-2.14-1.4 1.35c-.15.15-.28.28-.58.28l.21-2.96 5.38-4.86c.23-.21-.05-.33-.36-.12l-6.65 4.19-2.86-.89c-.62-.2-.63-.62.13-.92l11.18-4.31c.52-.19.97.12.8.78z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ZaloBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#0068FF" />
      <path
        d="M6.8 8.6h5.4l-5.4 6.8h5.6"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="16.2" cy="13.5" r="2.1" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

export function XBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="fill-[#181D1A] dark:fill-[#DFE4DF]"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

export function ThreadsBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        className="stroke-[#181D1A] dark:stroke-[#DFE4DF]"
        d="M16.5 11.2c-.2-3-1.9-4.7-4.5-4.7-2.4 0-4.2 1.5-4.6 3.7M15.8 12.1c-.4 2.6-2 4.2-4.3 4.2-1.8 0-3-1-3-2.4 0-1.5 1.3-2.5 3.3-2.5 1.4 0 2.7.3 3.7.9 1.6.9 2.6 2.3 2.6 4.1 0 2.9-2.5 5.1-6.2 5.1-4.5 0-7.4-3-7.4-7.5S7.4 3.5 12.2 3.5c4.2 0 7.1 2.2 7.8 5.8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StoreBagBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="store-grad" x1="4" y1="6" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <path
        d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5"
        stroke="#047857"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="4" y="7.5" width="16" height="13.5" rx="3.5" fill="url(#store-grad)" />
      <path d="M9.5 12a2.5 2.5 0 0 0 5 0" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function ChannelBrandIcon({
  icon,
  variant = 'card',
}: {
  icon: ChannelIconType;
  variant?: 'card' | 'social';
}) {
  const sizeClass = variant === 'social' ? 'w-5 h-5' : 'w-6 h-6';

  switch (icon) {
    case 'website':
      return <WebsiteGlobeBrandIcon className={sizeClass} />;
    case 'tiktok':
      return <TikTokBrandIcon className={sizeClass} />;
    case 'youtube':
      return variant === 'social' ? (
        <YouTubeBrandIcon className={sizeClass} />
      ) : (
        <YouTubeCardBrandIcon className={sizeClass} />
      );
    case 'facebook':
      return <FacebookBrandIcon className={sizeClass} />;
    case 'instagram':
      return <InstagramBrandIcon className={sizeClass} />;
    case 'contact':
      return <ContactMailBrandIcon className={sizeClass} />;
    case 'shopee':
      return <ShopeeBrandIcon className={sizeClass} />;
    case 'telegram':
      return <TelegramBrandIcon className={sizeClass} />;
    case 'zalo':
      return <ZaloBrandIcon className={sizeClass} />;
    case 'x':
      return <XBrandIcon className={sizeClass} />;
    case 'threads':
      return <ThreadsBrandIcon className={sizeClass} />;
    case 'store':
      return <StoreBagBrandIcon className={sizeClass} />;
  }
}

/**
 * Returns subtle, icon-matched colored border & soft glass tint Tailwind classes
 * for each channel link icon container in both light and dark modes.
 */
export function getChannelIconBoxClasses(icon: ChannelIconType): string {
  switch (icon) {
    case 'website':
      return 'bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.15] border-[#10B981]/35 dark:border-[#34D399]/40 group-hover:border-[#0EA5E9]/60 dark:group-hover:border-[#34D399]/70';
    case 'tiktok':
      return 'bg-[#FE2C55]/[0.07] dark:bg-[#25F4EE]/[0.12] border-[#FE2C55]/30 dark:border-[#25F4EE]/35 group-hover:border-[#FE2C55]/55 dark:group-hover:border-[#25F4EE]/65';
    case 'youtube':
      return 'bg-[#FF0000]/[0.07] dark:bg-[#FF0000]/[0.14] border-[#FF0000]/30 dark:border-[#FF5C5C]/40 group-hover:border-[#FF0000]/55 dark:group-hover:border-[#FF5C5C]/70';
    case 'facebook':
      return 'bg-[#1877F2]/[0.08] dark:bg-[#1877F2]/[0.16] border-[#1877F2]/35 dark:border-[#60A5FA]/40 group-hover:border-[#1877F2]/60 dark:group-hover:border-[#60A5FA]/70';
    case 'instagram':
      return 'bg-[#D6249F]/[0.08] dark:bg-[#D6249F]/[0.15] border-[#D6249F]/35 dark:border-[#F472B6]/40 group-hover:border-[#D6249F]/60 dark:group-hover:border-[#F472B6]/70';
    case 'contact':
      return 'bg-[#F59E0B]/[0.09] dark:bg-[#F59E0B]/[0.15] border-[#F59E0B]/40 dark:border-[#FBBF24]/40 group-hover:border-[#EF4444]/60 dark:group-hover:border-[#FBBF24]/70';
    case 'shopee':
      return 'bg-[#EE4D2D]/[0.08] dark:bg-[#EE4D2D]/[0.15] border-[#EE4D2D]/35 dark:border-[#FB7185]/40 group-hover:border-[#EE4D2D]/60';
    case 'telegram':
      return 'bg-[#229ED9]/[0.08] dark:bg-[#229ED9]/[0.15] border-[#229ED9]/35 dark:border-[#38BDF8]/40 group-hover:border-[#229ED9]/65';
    case 'zalo':
      return 'bg-[#0068FF]/[0.08] dark:bg-[#0068FF]/[0.15] border-[#0068FF]/35 dark:border-[#60A5FA]/40 group-hover:border-[#0068FF]/65';
    case 'x':
    case 'threads':
      return 'bg-[#181D1A]/[0.05] dark:bg-[#DFE4DF]/[0.10] border-[#181D1A]/20 dark:border-[#DFE4DF]/25 group-hover:border-[#181D1A]/40 dark:group-hover:border-[#DFE4DF]/45';
    case 'store':
      return 'bg-[#047857]/[0.08] dark:bg-[#10B981]/[0.15] border-[#047857]/35 dark:border-[#34D399]/40 group-hover:border-[#10B981]/60';
  }
}

/**
 * Returns subtle colored border accents for the circular social icon pills.
 */
export function getSocialPillBorderClasses(icon: ChannelIconType): string {
  switch (icon) {
    case 'youtube':
      return 'border-[#FF0000]/25 dark:border-[#FF5C5C]/30 hover:border-[#FF0000]/50 dark:hover:border-[#FF5C5C]/55';
    case 'facebook':
      return 'border-[#1877F2]/25 dark:border-[#60A5FA]/30 hover:border-[#1877F2]/50 dark:hover:border-[#60A5FA]/55';
    case 'tiktok':
      return 'border-[#FE2C55]/25 dark:border-[#25F4EE]/30 hover:border-[#FE2C55]/50 dark:hover:border-[#25F4EE]/55';
    case 'instagram':
      return 'border-[#D6249F]/25 dark:border-[#F472B6]/30 hover:border-[#D6249F]/50 dark:hover:border-[#F472B6]/55';
    case 'telegram':
      return 'border-[#229ED9]/25 dark:border-[#38BDF8]/30 hover:border-[#229ED9]/50';
    case 'zalo':
      return 'border-[#0068FF]/25 dark:border-[#60A5FA]/30 hover:border-[#0068FF]/50';
    default:
      return 'border-[#10B981]/25 dark:border-[#34D399]/30 hover:border-[#10B981]/50';
  }
}
