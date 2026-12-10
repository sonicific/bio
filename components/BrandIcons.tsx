import React from 'react';
import {
  Baby,
  BedDouble,
  BookOpen,
  Building2,
  Camera,
  Car,
  ChefHat,
  Cpu,
  CupSoda,
  Droplets,
  Flower2,
  Footprints,
  Gamepad2,
  Gem,
  Gift,
  Glasses,
  GraduationCap,
  Headphones,
  HeartPulse,
  Home,
  Lamp,
  Layers,
  Monitor,
  Music,
  Palette,
  PawPrint,
  Plane,
  Puzzle,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  SprayCan,
  Tag,
  Tent,
  Trophy,
  UtensilsCrossed,
  Wallet,
  Watch,
  Wrench,
} from 'lucide-react';
import { ChannelPlatform } from '@/lib/channel-platforms';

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
        className="fill-[#181D1A] dark:fill-[#F3F8F5]"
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

export function GmailBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5H6.5V11L3 7.5z" />
      <path fill="#34A853" d="M17.5 11v8.5h2A1.5 1.5 0 0 0 21 18V7.5L17.5 11z" />
      <path fill="#FBBC04" d="M17.5 6.5V11L21 7.5V6a1.5 1.5 0 0 0-2.4-1.2l-1.1 1.7z" />
      <path fill="#EA4335" d="M6.5 11V6.5L12 10.7l5.5-4.2V11L12 15.2 6.5 11z" />
      <path fill="#C5221F" d="M3 6v1.5L6.5 11V6.5L5.4 4.8A1.5 1.5 0 0 0 3 6z" />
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

export function ThreadsBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        className="stroke-[#181D1A] dark:stroke-[#F3F8F5]"
        d="M16.7 11.4c-.2-3.1-2-4.9-4.7-4.9-2.5 0-4.3 1.5-4.7 3.8M15.9 12.2c-.4 2.7-2 4.3-4.3 4.3-1.8 0-3-1-3-2.5 0-1.5 1.3-2.5 3.3-2.5 1.5 0 2.8.3 3.8 1 1.6 1 2.6 2.4 2.6 4.2 0 2.9-2.5 5.1-6.3 5.1-4.6 0-7.5-3.1-7.5-7.7S7.4 3.5 12.3 3.5c4.2 0 7.1 2.2 7.8 5.9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KoFiBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 7.5h13a1.5 1.5 0 0 1 1.5 1.5v5.2a5.3 5.3 0 0 1-5.3 5.3H8.8a5.3 5.3 0 0 1-5.3-5.3V7.5z"
        fill="#29ABE0"
      />
      <path
        d="M17.5 9.2h1.6a2.4 2.4 0 0 1 0 4.8h-1.6"
        stroke="#29ABE0"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M10.75 15.8s-3.15-1.95-3.15-3.95a1.85 1.85 0 0 1 3.15-1.3 1.85 1.85 0 0 1 3.15 1.3c0 2-3.15 3.95-3.15 3.95z"
        fill="#FF5E5B"
      />
    </svg>
  );
}

export function BuyMeACoffeeBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#FFDD00" />
      <path
        d="M7.5 9.5h9l-.9 7.6a1.6 1.6 0 0 1-1.6 1.4H10a1.6 1.6 0 0 1-1.6-1.4l-.9-7.6z"
        fill="#FFFFFF"
        stroke="#181D1A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M6.8 9.2h10.4" stroke="#181D1A" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8.5 7.2h7" stroke="#181D1A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.4 13.3c1.6.9 3.6.9 5.2 0" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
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

export function LazadaBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="lazada-grad" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6A00" />
          <stop offset="55%" stopColor="#F50057" />
          <stop offset="100%" stopColor="#1D2A8A" />
        </linearGradient>
      </defs>
      <path
        fill="url(#lazada-grad)"
        d="M12 20.5c-.4 0-.8-.1-1.1-.4L3.6 14.3A4.6 4.6 0 0 1 2 10.8V7.6a2 2 0 0 1 1.1-1.8l3.1-1.5a2 2 0 0 1 2 .2L12 7.1l3.8-2.6a2 2 0 0 1 2-.2l3.1 1.5A2 2 0 0 1 22 7.6v3.2c0 1.4-.6 2.7-1.6 3.5l-7.3 5.8c-.3.3-.7.4-1.1.4z"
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
        className="fill-[#181D1A] dark:fill-[#F3F8F5]"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

export function DiscordBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function LinkedInBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function GitHubBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="fill-[#181D1A] dark:fill-[#F3F8F5]"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  );
}

export function WhatsAppBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M16.5 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2 0 1.1.8 2.2.9 2.4.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.3-.2-.5-.3z"
      />
    </svg>
  );
}

export function SpotifyBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1DB954" />
      <path
        d="M7.5 9.6c2.9-.8 6.4-.5 9.1.9M8.3 12.7c2.4-.6 5.2-.4 7.4.8M9 15.6c1.9-.5 4.1-.3 5.8.6"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function PatreonBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="3.5" height="16" rx="1.2" fill="#FF424D" />
      <circle cx="14.5" cy="10.2" r="5.8" fill="#FF424D" />
    </svg>
  );
}

export function TwitchBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#9146FF"
        d="M4.3 3L3 6.3v13.4h4.5V22l2.3-2.3h3.6L21 12.1V3H4.3zm14.9 8.4l-2.9 2.9h-4.6l-2.5 2.5v-2.5H6V4.8h13.2v6.6z"
      />
      <rect x="14.2" y="7.5" width="1.8" height="4.2" fill="#9146FF" />
      <rect x="10.2" y="7.5" width="1.8" height="4.2" fill="#9146FF" />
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

export function CoffeeBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="coffee-grad" x1="4" y1="8" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>
      <path d="M8.5 5.2c0-1 .8-1.5.8-2.4M12 5.2c0-1 .8-1.5.8-2.4" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M4.5 8.5h11.5v6a5.2 5.2 0 0 1-5.2 5.2H9.7a5.2 5.2 0 0 1-5.2-5.2v-6z"
        fill="url(#coffee-grad)"
      />
      <path
        d="M16 10h1.8a2.3 2.3 0 0 1 0 4.6H16"
        stroke="#B45309"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M7.2 11.2h6.1" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export function CraftBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="craft-grad" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <circle cx="11.5" cy="12.5" r="7.5" fill="url(#craft-grad)" />
      <path
        d="M6.2 9.8c3.2-.8 7 .3 10 2.8M5.6 13.5c3.4-.6 7 .6 9.8 3.2M9.2 6.2c2.8 1.6 4.7 4.5 5.5 8.2"
        stroke="#FFF1F2"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path d="M16.8 6.8l3.2-3.2" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.2" cy="3.4" r="1.2" fill="#FDA4AF" />
    </svg>
  );
}

export function FitnessBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fit-grad" x1="3" y1="6" x2="21" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <rect x="3" y="8.5" width="3" height="7" rx="1.2" fill="url(#fit-grad)" />
      <rect x="6.5" y="6.5" width="2.8" height="11" rx="1.2" fill="url(#fit-grad)" />
      <rect x="9.3" y="10.7" width="5.4" height="2.6" rx="0.8" fill="#0F766E" />
      <rect x="14.7" y="6.5" width="2.8" height="11" rx="1.2" fill="url(#fit-grad)" />
      <rect x="18" y="8.5" width="3" height="7" rx="1.2" fill="url(#fit-grad)" />
    </svg>
  );
}

export function ErgonomicBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ergo-grad" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.8l7.5 3.2v5.4c0 4.6-3.1 8.5-7.5 9.8-4.4-1.3-7.5-5.2-7.5-9.8V6L12 2.8z"
        fill="url(#ergo-grad)"
      />
      <path
        d="M8.8 12.2l2.2 2.2 4.4-4.6"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LunchBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lunch-grad" x1="3" y1="6" x2="21" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path d="M8.5 7.5V6.2A2.7 2.7 0 0 1 11.2 3.5h1.6a2.7 2.7 0 0 1 2.7 2.7v1.3" stroke="#047857" strokeWidth="1.9" strokeLinecap="round" />
      <rect x="3.5" y="7.5" width="17" height="12.5" rx="3.5" fill="url(#lunch-grad)" />
      <path d="M4.5 12h15" stroke="#ECFDF5" strokeWidth="1.6" opacity="0.9" />
      <rect x="9.8" y="10.8" width="4.4" height="2.4" rx="1" fill="#FFFFFF" />
    </svg>
  );
}

export function ChromeBrowserIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <clipPath id="chrome-outer-clip">
          <circle cx="24" cy="24" r="21" />
        </clipPath>
      </defs>
      <g clipPath="url(#chrome-outer-clip)">
        {/* Yellow bottom-right sector */}
        <circle cx="24" cy="24" r="21" fill="#FBBC04" />
        {/* Green bottom-left sector with exact tangent edges */}
        <path
          fill="#34A853"
          d="M0.77 2.77 L15.77 28.75 L24 24 L32.23 28.75 L17.23 54.73 L-4 54.73 L-4 2.77 Z"
        />
        {/* Red top sector with exact tangent edges */}
        <path
          fill="#EA4335"
          d="M0.77 2.77 L15.77 28.75 L24 24 L24 14.5 L52 14.5 L52 -4 L0.77 -4 Z"
        />
      </g>
      <circle cx="24" cy="24" r="9.8" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="7.7" fill="#4285F4" />
    </svg>
  );
}

export function SafariBrowserIcon({ className = 'w-9 h-9' }: { className?: string }) {
  const tickAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="safari-dial-grad" x1="24" y1="5" x2="24" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38C6FF" />
          <stop offset="100%" stopColor="#1B6EF3" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="18.2" fill="url(#safari-dial-grad)" />
      {tickAngles.map((deg) => (
        <line
          key={deg}
          x1="24"
          y1="7.8"
          x2="24"
          y2={deg % 90 === 0 ? '11' : '9.8'}
          stroke="#FFFFFF"
          strokeWidth={deg % 90 === 0 ? '1.6' : '1.1'}
          strokeLinecap="round"
          opacity="0.88"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <g transform="rotate(45 24 24)">
        <polygon points="24,9.5 27.6,24 20.4,24" fill="#FF3B30" />
        <polygon points="24,38.5 27.6,24 20.4,24" fill="#FFFFFF" />
        <circle cx="24" cy="24" r="1.7" fill="#E2E8F0" />
      </g>
    </svg>
  );
}

export function EdgeBrowserIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="edge-deep" x1="8" y1="30" x2="40" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C59A4" />
          <stop offset="100%" stopColor="#114A8B" />
        </linearGradient>
        <linearGradient id="edge-mid" x1="10" y1="10" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0078D4" />
          <stop offset="100%" stopColor="#28A8EA" />
        </linearGradient>
        <linearGradient id="edge-top" x1="8" y1="6" x2="42" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#35C1F1" />
          <stop offset="55%" stopColor="#2CD19F" />
          <stop offset="100%" stopColor="#4CE08A" />
        </linearGradient>
        <clipPath id="edge-outer-clip">
          <circle cx="24" cy="24" r="21" />
        </clipPath>
      </defs>
      <g clipPath="url(#edge-outer-clip)">
        {/* Lower deep blue wave */}
        <path
          fill="url(#edge-deep)"
          d="M41.5 34.2C37.8 41.2 30.8 45.5 22.8 45.2 11.4 44.8 3 35.4 3 24c0-3 .6-5.8 1.6-8.4 3 10.2 11.8 17.5 23.2 17.5 5.3 0 10.1-1.3 13.7-3.6v4.7z"
        />
        {/* Left & middle azure curl */}
        <path
          fill="url(#edge-mid)"
          d="M23.5 3C12 3 3 12.2 3 23.8c0 9.6 6.4 17.8 15.2 20.3-4.6-2.8-7.4-7.8-7.2-13.5.3-7.6 6.5-13.6 14.1-13.6 5.2 0 9.8 2.8 12.2 7.1l7.7-4.1C41.8 10 33.4 3 23.5 3z"
        />
        {/* Top mint-teal crest */}
        <path
          fill="url(#edge-top)"
          d="M24 3C14.8 3 7.2 8.9 4.3 17.1c3.4-3.7 8.4-5.9 14.1-5.9 8.9 0 15.8 5.2 15.8 11.7 0 2.7-1.1 5.1-3.1 6.7 8.1-1.1 13.9-6.6 13.9-13.4C45 8.8 35.6 3 24 3z"
        />
        {/* Crisp inner white counter */}
        <circle cx="23.5" cy="24.5" r="7.2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function SamsungInternetBrowserIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="samsung-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#5243E8" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="13" fill="url(#samsung-bg)" />
      {/* Back orbital ring behind planet */}
      <ellipse
        cx="24"
        cy="24"
        rx="16.2"
        ry="5.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        opacity="0.55"
        transform="rotate(-24 24 24)"
      />
      {/* Planet sphere */}
      <circle cx="24" cy="24" r="9.4" fill="#FFFFFF" />
      {/* Front orbital arc crossing over planet */}
      <path
        d="M9.6 29.8 C15.2 31.8 33.4 24.4 38.4 18.2"
        fill="none"
        stroke="#6B52F5"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M9.2 30 C14.8 32 33.6 24.4 38.8 18"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AmazonBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        className="fill-[#181D1A] dark:fill-[#F3F8F5]"
        d="M14.7 13.7c-.8 0-1.6-.4-1.6-1.2 0-.9.8-1.4 2.2-1.4h1.1v.6c0 1.2-.7 2-1.7 2zm4-3.7c0-2.1-1.5-3.3-4.1-3.3-2 0-3.5.7-4.1 2.2l2 .6c.4-.8 1.1-1.1 2-1.1 1.1 0 1.7.5 1.7 1.4v.5h-1.4c-2.6 0-4.2 1.1-4.2 3 0 1.7 1.3 2.9 3.2 2.9 1.3 0 2.2-.5 2.8-1.3l.3 1.1h2c-.1-.7-.2-1.4-.2-2.2V10z"
      />
      <path
        d="M4.5 17.5c4.2 2.9 10.6 2.9 14.8-.2"
        stroke="#FF9900"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M17.3 16.5l2.5.4-.5 2.4"
        stroke="#FF9900"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EtsyBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F1641E" />
      <path
        d="M8.5 7.5h7.4v2h-5v2.7h4.2v1.9h-4.2v3h5.2v2H8.5V7.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PinterestBrandIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#E60023" />
      <path
        fill="#FFFFFF"
        d="M12.2 6.4c-3.1 0-4.9 2.1-4.9 4.4 0 1.1.6 2.3 1.6 2.7.2.1.3 0 .3-.2l.3-1c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.5 1.1-2.8 3-2.8 1.6 0 2.6 1 2.6 2.4 0 1.8-.8 3.2-2.1 3.2-.7 0-1.2-.6-1-1.3.2-.8.6-1.7.6-2.3 0-.5-.3-1-.9-1-.7 0-1.3.7-1.3 1.7 0 .6.2 1 .2 1l-.9 3.7c-.2.9-.1 2.1 0 2.2 0 .1.1.1.2 0 .1-.1 1-1.3 1.3-2.3l.5-1.8c.3.5 1 .9 1.8.9 2.4 0 4.1-2.1 4.1-4.9 0-2.6-2.1-4.8-4.9-4.8z"
      />
    </svg>
  );
}

export function ChannelBrandIcon({
  icon,
  variant = 'card',
}: {
  icon: ChannelPlatform;
  variant?: 'card' | 'social';
}) {
  const sizeClass = variant === 'social' ? 'w-5 h-5' : 'w-6 h-6';
  const nicheClass = variant === 'social' ? 'w-[18px] h-[18px]' : 'w-[22px] h-[22px]';

  switch (icon) {
    // General & Marketplaces
    case ChannelPlatform.Website:
      return <WebsiteGlobeBrandIcon className={sizeClass} />;
    case ChannelPlatform.Store:
      return <StoreBagBrandIcon className={sizeClass} />;
    case ChannelPlatform.Shopee:
      return <ShopeeBrandIcon className={sizeClass} />;
    case ChannelPlatform.Lazada:
      return <LazadaBrandIcon className={sizeClass} />;
    case ChannelPlatform.Amazon:
      return <AmazonBrandIcon className={sizeClass} />;
    case ChannelPlatform.Etsy:
      return <EtsyBrandIcon className={sizeClass} />;

    // Social & Creator Channels
    case ChannelPlatform.TikTok:
      return <TikTokBrandIcon className={sizeClass} />;
    case ChannelPlatform.YouTube:
      return variant === 'social' ? (
        <YouTubeBrandIcon className={sizeClass} />
      ) : (
        <YouTubeCardBrandIcon className={sizeClass} />
      );
    case ChannelPlatform.Facebook:
      return <FacebookBrandIcon className={sizeClass} />;
    case ChannelPlatform.Instagram:
      return <InstagramBrandIcon className={sizeClass} />;
    case ChannelPlatform.Threads:
      return <ThreadsBrandIcon className={sizeClass} />;
    case ChannelPlatform.Pinterest:
      return <PinterestBrandIcon className={sizeClass} />;
    case ChannelPlatform.Gmail:
      return <GmailBrandIcon className={sizeClass} />;
    case ChannelPlatform.Email:
      return <ContactMailBrandIcon className={sizeClass} />;
    case ChannelPlatform.KoFi:
      return <KoFiBrandIcon className={sizeClass} />;
    case ChannelPlatform.BuyMeACoffee:
      return <BuyMeACoffeeBrandIcon className={sizeClass} />;
    case ChannelPlatform.Telegram:
      return <TelegramBrandIcon className={sizeClass} />;
    case ChannelPlatform.Zalo:
      return <ZaloBrandIcon className={sizeClass} />;
    case ChannelPlatform.X:
      return <XBrandIcon className={sizeClass} />;
    case ChannelPlatform.Discord:
      return <DiscordBrandIcon className={sizeClass} />;
    case ChannelPlatform.LinkedIn:
      return <LinkedInBrandIcon className={sizeClass} />;
    case ChannelPlatform.GitHub:
      return <GitHubBrandIcon className={sizeClass} />;
    case ChannelPlatform.WhatsApp:
      return <WhatsAppBrandIcon className={sizeClass} />;
    case ChannelPlatform.Spotify:
      return <SpotifyBrandIcon className={sizeClass} />;
    case ChannelPlatform.Patreon:
      return <PatreonBrandIcon className={sizeClass} />;
    case ChannelPlatform.Twitch:
      return <TwitchBrandIcon className={sizeClass} />;

    // Food & Beverage Niches
    case ChannelPlatform.Coffee:
      return <CoffeeBrandIcon className={sizeClass} />;
    case ChannelPlatform.Lunch:
      return <LunchBrandIcon className={sizeClass} />;
    case ChannelPlatform.Food:
      return (
        <UtensilsCrossed
          className={`${nicheClass} text-[#EA580C] dark:text-[#FB923C]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Kitchen:
      return (
        <ChefHat
          className={`${nicheClass} text-[#D97706] dark:text-[#FBBF24]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Drinkware:
      return (
        <CupSoda
          className={`${nicheClass} text-[#0284C7] dark:text-[#38BDF8]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Fashion & Beauty Niches
    case ChannelPlatform.Fashion:
      return (
        <Shirt
          className={`${nicheClass} text-[#DB2777] dark:text-[#F472B6]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Beauty:
      return (
        <Sparkles
          className={`${nicheClass} text-[#E11D48] dark:text-[#FB7185]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Skincare:
      return (
        <Droplets
          className={`${nicheClass} text-[#0D9488] dark:text-[#2DD4BF]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Jewelry:
      return (
        <Gem
          className={`${nicheClass} text-[#9333EA] dark:text-[#C084FC]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Shoes:
      return (
        <Footprints
          className={`${nicheClass} text-[#EA580C] dark:text-[#FB923C]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Watches:
      return (
        <Watch
          className={`${nicheClass} text-[#475569] dark:text-[#CBD5E1]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Bags:
      return (
        <ShoppingBag
          className={`${nicheClass} text-[#B45309] dark:text-[#F59E0B]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Eyewear:
      return (
        <Glasses
          className={`${nicheClass} text-[#2563EB] dark:text-[#60A5FA]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Home, Living & DIY Niches
    case ChannelPlatform.Home:
      return (
        <Home
          className={`${nicheClass} text-[#C2410C] dark:text-[#FB923C]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Lighting:
      return (
        <Lamp
          className={`${nicheClass} text-[#CA8A04] dark:text-[#FACC15]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Garden:
      return (
        <Flower2
          className={`${nicheClass} text-[#16A34A] dark:text-[#4ADE80]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Cleaning:
      return (
        <SprayCan
          className={`${nicheClass} text-[#0284C7] dark:text-[#38BDF8]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Tools:
      return (
        <Wrench
          className={`${nicheClass} text-[#475569] dark:text-[#CBD5E1]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Bedding:
      return (
        <BedDouble
          className={`${nicheClass} text-[#6366F1] dark:text-[#A5B4FC]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Tech, Desk & Gaming Niches
    case ChannelPlatform.Tech:
      return (
        <Smartphone
          className={`${nicheClass} text-[#2563EB] dark:text-[#60A5FA]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Desk:
      return (
        <Monitor
          className={`${nicheClass} text-[#4F46E5] dark:text-[#818CF8]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Gaming:
      return (
        <Gamepad2
          className={`${nicheClass} text-[#7C3AED] dark:text-[#A78BFA]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Audio:
      return (
        <Headphones
          className={`${nicheClass} text-[#E11D48] dark:text-[#FB7185]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Camera:
      return (
        <Camera
          className={`${nicheClass} text-[#0891B2] dark:text-[#22D3EE]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.SmartHome:
      return (
        <Cpu
          className={`${nicheClass} text-[#059669] dark:text-[#34D399]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Health, Fitness & Outdoors Niches
    case ChannelPlatform.Fitness:
      return <FitnessBrandIcon className={sizeClass} />;
    case ChannelPlatform.Ergonomic:
      return <ErgonomicBrandIcon className={sizeClass} />;
    case ChannelPlatform.Health:
      return (
        <HeartPulse
          className={`${nicheClass} text-[#EF4444] dark:text-[#F87171]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Sports:
      return (
        <Trophy
          className={`${nicheClass} text-[#D97706] dark:text-[#FBBF24]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Outdoor:
      return (
        <Tent
          className={`${nicheClass} text-[#15803D] dark:text-[#4ADE80]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Travel:
      return (
        <Plane
          className={`${nicheClass} text-[#0284C7] dark:text-[#38BDF8]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Hobbies, Family & Lifestyle Niches
    case ChannelPlatform.Craft:
      return <CraftBrandIcon className={sizeClass} />;
    case ChannelPlatform.Art:
      return (
        <Palette
          className={`${nicheClass} text-[#C026D3] dark:text-[#E879F9]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Pets:
      return (
        <PawPrint
          className={`${nicheClass} text-[#EA580C] dark:text-[#FB923C]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Baby:
      return (
        <Baby
          className={`${nicheClass} text-[#EC4899] dark:text-[#F472B6]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Toys:
      return (
        <Puzzle
          className={`${nicheClass} text-[#F59E0B] dark:text-[#FBBF24]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Books:
      return (
        <BookOpen
          className={`${nicheClass} text-[#0F766E] dark:text-[#2DD4BF]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Music:
      return (
        <Music
          className={`${nicheClass} text-[#9333EA] dark:text-[#C084FC]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Auto:
      return (
        <Car
          className={`${nicheClass} text-[#DC2626] dark:text-[#F87171]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );

    // Digital, Services & Deals Niches
    case ChannelPlatform.Digital:
      return (
        <Layers
          className={`${nicheClass} text-[#4F46E5] dark:text-[#818CF8]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Education:
      return (
        <GraduationCap
          className={`${nicheClass} text-[#1D4ED8] dark:text-[#60A5FA]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Finance:
      return (
        <Wallet
          className={`${nicheClass} text-[#047857] dark:text-[#34D399]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Gift:
      return (
        <Gift
          className={`${nicheClass} text-[#E11D48] dark:text-[#FB7185]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.Deals:
      return (
        <Tag
          className={`${nicheClass} text-[#EF4444] dark:text-[#FB7185]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
    case ChannelPlatform.RealEstate:
      return (
        <Building2
          className={`${nicheClass} text-[#0F766E] dark:text-[#2DD4BF]`}
          strokeWidth={2}
          aria-hidden="true"
        />
      );
  }
}

const CHANNEL_ICON_BOX_STYLES: Record<ChannelPlatform, string> = {
  // General & Marketplaces
  [ChannelPlatform.Website]:
    'bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.16] border-[#10B981]/35 dark:border-[#34D399]/35 group-hover:border-[#0EA5E9]/60 dark:group-hover:border-[#34D399]/65',
  [ChannelPlatform.Store]:
    'bg-[#047857]/[0.08] dark:bg-[#10B981]/[0.16] border-[#047857]/35 dark:border-[#34D399]/40 group-hover:border-[#10B981]/60',
  [ChannelPlatform.Shopee]:
    'bg-[#EE4D2D]/[0.08] dark:bg-[#EE4D2D]/[0.16] border-[#EE4D2D]/35 dark:border-[#FB7185]/40 group-hover:border-[#EE4D2D]/60',
  [ChannelPlatform.Lazada]:
    'bg-[#F50057]/[0.08] dark:bg-[#F50057]/[0.16] border-[#F50057]/35 dark:border-[#FB7185]/40 group-hover:border-[#F50057]/60',
  [ChannelPlatform.Amazon]:
    'bg-[#FF9900]/[0.10] dark:bg-[#FF9900]/[0.16] border-[#FF9900]/40 dark:border-[#FBBF24]/40 group-hover:border-[#FF9900]/70',
  [ChannelPlatform.Etsy]:
    'bg-[#F1641E]/[0.09] dark:bg-[#F1641E]/[0.16] border-[#F1641E]/35 dark:border-[#FB923C]/40 group-hover:border-[#F1641E]/65',

  // Social & Creator Channels
  [ChannelPlatform.TikTok]:
    'bg-[#FE2C55]/[0.07] dark:bg-[#25F4EE]/[0.12] border-[#FE2C55]/30 dark:border-[#25F4EE]/35 group-hover:border-[#FE2C55]/55 dark:group-hover:border-[#25F4EE]/65',
  [ChannelPlatform.YouTube]:
    'bg-[#FF0000]/[0.07] dark:bg-[#FF0000]/[0.14] border-[#FF0000]/30 dark:border-[#FF5C5C]/40 group-hover:border-[#FF0000]/55 dark:group-hover:border-[#FF5C5C]/70',
  [ChannelPlatform.Facebook]:
    'bg-[#1877F2]/[0.08] dark:bg-[#1877F2]/[0.16] border-[#1877F2]/35 dark:border-[#60A5FA]/40 group-hover:border-[#1877F2]/60 dark:group-hover:border-[#60A5FA]/70',
  [ChannelPlatform.Instagram]:
    'bg-[#D6249F]/[0.08] dark:bg-[#D6249F]/[0.16] border-[#D6249F]/35 dark:border-[#F472B6]/40 group-hover:border-[#D6249F]/60 dark:group-hover:border-[#F472B6]/70',
  [ChannelPlatform.Threads]:
    'bg-[#181D1A]/[0.05] dark:bg-white/[0.08] border-[#181D1A]/20 dark:border-white/20 group-hover:border-[#181D1A]/40 dark:group-hover:border-white/40',
  [ChannelPlatform.Pinterest]:
    'bg-[#E60023]/[0.08] dark:bg-[#E60023]/[0.15] border-[#E60023]/35 dark:border-[#FB7185]/40 group-hover:border-[#E60023]/65',
  [ChannelPlatform.Gmail]:
    'bg-[#EA4335]/[0.08] dark:bg-[#EA4335]/[0.15] border-[#EA4335]/35 dark:border-[#F87171]/40 group-hover:border-[#EA4335]/60 dark:group-hover:border-[#F87171]/70',
  [ChannelPlatform.Email]:
    'bg-[#F59E0B]/[0.09] dark:bg-[#F59E0B]/[0.16] border-[#F59E0B]/40 dark:border-[#FBBF24]/40 group-hover:border-[#EF4444]/60 dark:group-hover:border-[#FBBF24]/70',
  [ChannelPlatform.KoFi]:
    'bg-[#29ABE0]/[0.09] dark:bg-[#29ABE0]/[0.16] border-[#29ABE0]/35 dark:border-[#38BDF8]/40 group-hover:border-[#29ABE0]/65 dark:group-hover:border-[#38BDF8]/70',
  [ChannelPlatform.BuyMeACoffee]:
    'bg-[#FFDD00]/[0.16] dark:bg-[#FFDD00]/[0.15] border-[#EAB308]/45 dark:border-[#FACC15]/40 group-hover:border-[#CA8A04]/70 dark:group-hover:border-[#FACC15]/70',
  [ChannelPlatform.Telegram]:
    'bg-[#229ED9]/[0.08] dark:bg-[#229ED9]/[0.16] border-[#229ED9]/35 dark:border-[#38BDF8]/40 group-hover:border-[#229ED9]/65',
  [ChannelPlatform.Zalo]:
    'bg-[#0068FF]/[0.08] dark:bg-[#0068FF]/[0.16] border-[#0068FF]/35 dark:border-[#60A5FA]/40 group-hover:border-[#0068FF]/65',
  [ChannelPlatform.X]:
    'bg-[#181D1A]/[0.05] dark:bg-white/[0.08] border-[#181D1A]/20 dark:border-white/20 group-hover:border-[#181D1A]/40 dark:group-hover:border-white/40',
  [ChannelPlatform.Discord]:
    'bg-[#5865F2]/[0.08] dark:bg-[#5865F2]/[0.18] border-[#5865F2]/35 dark:border-[#818CF8]/40 group-hover:border-[#5865F2]/65',
  [ChannelPlatform.LinkedIn]:
    'bg-[#0A66C2]/[0.08] dark:bg-[#0A66C2]/[0.18] border-[#0A66C2]/35 dark:border-[#60A5FA]/40 group-hover:border-[#0A66C2]/65',
  [ChannelPlatform.GitHub]:
    'bg-[#181D1A]/[0.05] dark:bg-white/[0.08] border-[#181D1A]/20 dark:border-white/20 group-hover:border-[#181D1A]/40 dark:group-hover:border-white/40',
  [ChannelPlatform.WhatsApp]:
    'bg-[#25D366]/[0.09] dark:bg-[#25D366]/[0.16] border-[#25D366]/35 dark:border-[#4ADE80]/40 group-hover:border-[#25D366]/65',
  [ChannelPlatform.Spotify]:
    'bg-[#1DB954]/[0.09] dark:bg-[#1DB954]/[0.16] border-[#1DB954]/35 dark:border-[#4ADE80]/40 group-hover:border-[#1DB954]/65',
  [ChannelPlatform.Patreon]:
    'bg-[#FF424D]/[0.08] dark:bg-[#FF424D]/[0.16] border-[#FF424D]/35 dark:border-[#FB7185]/40 group-hover:border-[#FF424D]/65',
  [ChannelPlatform.Twitch]:
    'bg-[#9146FF]/[0.08] dark:bg-[#9146FF]/[0.18] border-[#9146FF]/35 dark:border-[#C084FC]/40 group-hover:border-[#9146FF]/65',

  // Food & Beverage Niches
  [ChannelPlatform.Coffee]:
    'bg-[#D97706]/[0.09] dark:bg-[#D97706]/[0.16] border-[#D97706]/35 dark:border-[#FBBF24]/40 group-hover:border-[#B45309]/65 dark:group-hover:border-[#FBBF24]/70',
  [ChannelPlatform.Food]:
    'bg-[#EA580C]/[0.09] dark:bg-[#EA580C]/[0.16] border-[#EA580C]/35 dark:border-[#FB923C]/40 group-hover:border-[#EA580C]/65',
  [ChannelPlatform.Lunch]:
    'bg-[#10B981]/[0.09] dark:bg-[#10B981]/[0.16] border-[#10B981]/35 dark:border-[#34D399]/40 group-hover:border-[#059669]/65 dark:group-hover:border-[#34D399]/70',
  [ChannelPlatform.Kitchen]:
    'bg-[#D97706]/[0.09] dark:bg-[#F59E0B]/[0.16] border-[#D97706]/35 dark:border-[#FBBF24]/40 group-hover:border-[#D97706]/65',
  [ChannelPlatform.Drinkware]:
    'bg-[#0284C7]/[0.09] dark:bg-[#0284C7]/[0.16] border-[#0284C7]/35 dark:border-[#38BDF8]/40 group-hover:border-[#0284C7]/65',

  // Fashion & Beauty Niches
  [ChannelPlatform.Fashion]:
    'bg-[#DB2777]/[0.08] dark:bg-[#DB2777]/[0.16] border-[#DB2777]/35 dark:border-[#F472B6]/40 group-hover:border-[#DB2777]/65',
  [ChannelPlatform.Beauty]:
    'bg-[#E11D48]/[0.08] dark:bg-[#E11D48]/[0.16] border-[#E11D48]/35 dark:border-[#FB7185]/40 group-hover:border-[#E11D48]/65',
  [ChannelPlatform.Skincare]:
    'bg-[#0D9488]/[0.09] dark:bg-[#14B8A6]/[0.16] border-[#0D9488]/35 dark:border-[#2DD4BF]/40 group-hover:border-[#0D9488]/65',
  [ChannelPlatform.Jewelry]:
    'bg-[#9333EA]/[0.08] dark:bg-[#9333EA]/[0.16] border-[#9333EA]/35 dark:border-[#C084FC]/40 group-hover:border-[#9333EA]/65',
  [ChannelPlatform.Shoes]:
    'bg-[#EA580C]/[0.08] dark:bg-[#EA580C]/[0.16] border-[#EA580C]/35 dark:border-[#FB923C]/40 group-hover:border-[#EA580C]/65',
  [ChannelPlatform.Watches]:
    'bg-[#475569]/[0.08] dark:bg-[#94A3B8]/[0.16] border-[#475569]/30 dark:border-[#CBD5E1]/35 group-hover:border-[#475569]/60',
  [ChannelPlatform.Bags]:
    'bg-[#B45309]/[0.09] dark:bg-[#D97706]/[0.16] border-[#B45309]/35 dark:border-[#F59E0B]/40 group-hover:border-[#B45309]/65',
  [ChannelPlatform.Eyewear]:
    'bg-[#2563EB]/[0.08] dark:bg-[#2563EB]/[0.16] border-[#2563EB]/35 dark:border-[#60A5FA]/40 group-hover:border-[#2563EB]/65',

  // Home, Living & DIY Niches
  [ChannelPlatform.Home]:
    'bg-[#C2410C]/[0.08] dark:bg-[#EA580C]/[0.16] border-[#C2410C]/35 dark:border-[#FB923C]/40 group-hover:border-[#C2410C]/65',
  [ChannelPlatform.Lighting]:
    'bg-[#CA8A04]/[0.10] dark:bg-[#EAB308]/[0.16] border-[#CA8A04]/40 dark:border-[#FACC15]/40 group-hover:border-[#CA8A04]/70',
  [ChannelPlatform.Garden]:
    'bg-[#16A34A]/[0.09] dark:bg-[#22C55E]/[0.16] border-[#16A34A]/35 dark:border-[#4ADE80]/40 group-hover:border-[#16A34A]/65',
  [ChannelPlatform.Cleaning]:
    'bg-[#0284C7]/[0.08] dark:bg-[#0EA5E9]/[0.16] border-[#0284C7]/35 dark:border-[#38BDF8]/40 group-hover:border-[#0284C7]/65',
  [ChannelPlatform.Tools]:
    'bg-[#475569]/[0.08] dark:bg-[#94A3B8]/[0.16] border-[#475569]/30 dark:border-[#CBD5E1]/35 group-hover:border-[#475569]/60',
  [ChannelPlatform.Bedding]:
    'bg-[#6366F1]/[0.08] dark:bg-[#6366F1]/[0.16] border-[#6366F1]/35 dark:border-[#A5B4FC]/40 group-hover:border-[#6366F1]/65',

  // Tech, Desk & Gaming Niches
  [ChannelPlatform.Tech]:
    'bg-[#2563EB]/[0.08] dark:bg-[#3B82F6]/[0.16] border-[#2563EB]/35 dark:border-[#60A5FA]/40 group-hover:border-[#2563EB]/65',
  [ChannelPlatform.Desk]:
    'bg-[#4F46E5]/[0.08] dark:bg-[#6366F1]/[0.16] border-[#4F46E5]/35 dark:border-[#818CF8]/40 group-hover:border-[#4F46E5]/65',
  [ChannelPlatform.Gaming]:
    'bg-[#7C3AED]/[0.09] dark:bg-[#8B5CF6]/[0.18] border-[#7C3AED]/35 dark:border-[#A78BFA]/40 group-hover:border-[#7C3AED]/65',
  [ChannelPlatform.Audio]:
    'bg-[#E11D48]/[0.08] dark:bg-[#F43F5E]/[0.16] border-[#E11D48]/35 dark:border-[#FB7185]/40 group-hover:border-[#E11D48]/65',
  [ChannelPlatform.Camera]:
    'bg-[#0891B2]/[0.09] dark:bg-[#06B6D4]/[0.16] border-[#0891B2]/35 dark:border-[#22D3EE]/40 group-hover:border-[#0891B2]/65',
  [ChannelPlatform.SmartHome]:
    'bg-[#059669]/[0.09] dark:bg-[#10B981]/[0.16] border-[#059669]/35 dark:border-[#34D399]/40 group-hover:border-[#059669]/65',

  // Health, Fitness & Outdoors Niches
  [ChannelPlatform.Fitness]:
    'bg-[#06B6D4]/[0.09] dark:bg-[#06B6D4]/[0.16] border-[#06B6D4]/35 dark:border-[#22D3EE]/40 group-hover:border-[#0D9488]/65 dark:group-hover:border-[#22D3EE]/70',
  [ChannelPlatform.Health]:
    'bg-[#EF4444]/[0.08] dark:bg-[#EF4444]/[0.16] border-[#EF4444]/35 dark:border-[#F87171]/40 group-hover:border-[#EF4444]/65',
  [ChannelPlatform.Sports]:
    'bg-[#D97706]/[0.09] dark:bg-[#F59E0B]/[0.16] border-[#D97706]/35 dark:border-[#FBBF24]/40 group-hover:border-[#D97706]/65',
  [ChannelPlatform.Outdoor]:
    'bg-[#15803D]/[0.09] dark:bg-[#22C55E]/[0.16] border-[#15803D]/35 dark:border-[#4ADE80]/40 group-hover:border-[#15803D]/65',
  [ChannelPlatform.Travel]:
    'bg-[#0284C7]/[0.09] dark:bg-[#0EA5E9]/[0.16] border-[#0284C7]/35 dark:border-[#38BDF8]/40 group-hover:border-[#0284C7]/65',
  [ChannelPlatform.Ergonomic]:
    'bg-[#4F46E5]/[0.08] dark:bg-[#6366F1]/[0.16] border-[#6366F1]/35 dark:border-[#818CF8]/40 group-hover:border-[#2563EB]/65 dark:group-hover:border-[#818CF8]/70',

  // Hobbies, Family & Lifestyle Niches
  [ChannelPlatform.Craft]:
    'bg-[#E11D48]/[0.08] dark:bg-[#FB7185]/[0.15] border-[#FB7185]/40 dark:border-[#FDA4AF]/40 group-hover:border-[#E11D48]/65 dark:group-hover:border-[#FDA4AF]/70',
  [ChannelPlatform.Art]:
    'bg-[#C026D3]/[0.08] dark:bg-[#D946EF]/[0.16] border-[#C026D3]/35 dark:border-[#E879F9]/40 group-hover:border-[#C026D3]/65',
  [ChannelPlatform.Pets]:
    'bg-[#EA580C]/[0.09] dark:bg-[#F97316]/[0.16] border-[#EA580C]/35 dark:border-[#FB923C]/40 group-hover:border-[#EA580C]/65',
  [ChannelPlatform.Baby]:
    'bg-[#EC4899]/[0.08] dark:bg-[#EC4899]/[0.16] border-[#EC4899]/35 dark:border-[#F472B6]/40 group-hover:border-[#EC4899]/65',
  [ChannelPlatform.Toys]:
    'bg-[#F59E0B]/[0.10] dark:bg-[#F59E0B]/[0.16] border-[#F59E0B]/40 dark:border-[#FBBF24]/40 group-hover:border-[#F59E0B]/65',
  [ChannelPlatform.Books]:
    'bg-[#0F766E]/[0.09] dark:bg-[#14B8A6]/[0.16] border-[#0F766E]/35 dark:border-[#2DD4BF]/40 group-hover:border-[#0F766E]/65',
  [ChannelPlatform.Music]:
    'bg-[#9333EA]/[0.08] dark:bg-[#A855F7]/[0.16] border-[#9333EA]/35 dark:border-[#C084FC]/40 group-hover:border-[#9333EA]/65',
  [ChannelPlatform.Auto]:
    'bg-[#DC2626]/[0.08] dark:bg-[#EF4444]/[0.16] border-[#DC2626]/35 dark:border-[#F87171]/40 group-hover:border-[#DC2626]/65',

  // Digital, Services & Deals Niches
  [ChannelPlatform.Digital]:
    'bg-[#4F46E5]/[0.08] dark:bg-[#6366F1]/[0.16] border-[#4F46E5]/35 dark:border-[#818CF8]/40 group-hover:border-[#4F46E5]/65',
  [ChannelPlatform.Education]:
    'bg-[#1D4ED8]/[0.08] dark:bg-[#3B82F6]/[0.16] border-[#1D4ED8]/35 dark:border-[#60A5FA]/40 group-hover:border-[#1D4ED8]/65',
  [ChannelPlatform.Finance]:
    'bg-[#047857]/[0.09] dark:bg-[#10B981]/[0.16] border-[#047857]/35 dark:border-[#34D399]/40 group-hover:border-[#047857]/65',
  [ChannelPlatform.Gift]:
    'bg-[#E11D48]/[0.08] dark:bg-[#F43F5E]/[0.16] border-[#E11D48]/35 dark:border-[#FB7185]/40 group-hover:border-[#E11D48]/65',
  [ChannelPlatform.Deals]:
    'bg-[#EF4444]/[0.09] dark:bg-[#EF4444]/[0.16] border-[#EF4444]/35 dark:border-[#FB7185]/40 group-hover:border-[#EF4444]/65',
  [ChannelPlatform.RealEstate]:
    'bg-[#0F766E]/[0.09] dark:bg-[#14B8A6]/[0.16] border-[#0F766E]/35 dark:border-[#2DD4BF]/40 group-hover:border-[#0F766E]/65',
};

const SOCIAL_PILL_BORDER_STYLES: Partial<Record<ChannelPlatform, string>> = {
  [ChannelPlatform.YouTube]:
    'border-[#FF0000]/25 dark:border-[#FF5C5C]/30 hover:border-[#FF0000]/50 dark:hover:border-[#FF5C5C]/60',
  [ChannelPlatform.Facebook]:
    'border-[#1877F2]/25 dark:border-[#60A5FA]/30 hover:border-[#1877F2]/50 dark:hover:border-[#60A5FA]/60',
  [ChannelPlatform.TikTok]:
    'border-[#FE2C55]/25 dark:border-[#25F4EE]/30 hover:border-[#FE2C55]/50 dark:hover:border-[#25F4EE]/60',
  [ChannelPlatform.Instagram]:
    'border-[#D6249F]/25 dark:border-[#F472B6]/30 hover:border-[#D6249F]/50 dark:hover:border-[#F472B6]/60',
  [ChannelPlatform.Threads]:
    'border-[#181D1A]/20 dark:border-white/20 hover:border-[#181D1A]/45 dark:hover:border-white/40',
  [ChannelPlatform.Gmail]:
    'border-[#EA4335]/25 dark:border-[#F87171]/30 hover:border-[#EA4335]/50',
  [ChannelPlatform.KoFi]:
    'border-[#29ABE0]/25 dark:border-[#38BDF8]/30 hover:border-[#29ABE0]/55',
  [ChannelPlatform.BuyMeACoffee]:
    'border-[#EAB308]/35 dark:border-[#FACC15]/35 hover:border-[#CA8A04]/60',
  [ChannelPlatform.Telegram]:
    'border-[#229ED9]/25 dark:border-[#38BDF8]/30 hover:border-[#229ED9]/55',
  [ChannelPlatform.Zalo]:
    'border-[#0068FF]/25 dark:border-[#60A5FA]/30 hover:border-[#0068FF]/55',
  [ChannelPlatform.Discord]:
    'border-[#5865F2]/25 dark:border-[#818CF8]/30 hover:border-[#5865F2]/55',
  [ChannelPlatform.LinkedIn]:
    'border-[#0A66C2]/25 dark:border-[#60A5FA]/30 hover:border-[#0A66C2]/55',
  [ChannelPlatform.X]:
    'border-[#181D1A]/20 dark:border-white/20 hover:border-[#181D1A]/45 dark:hover:border-white/40',
};

export function getChannelIconBoxClasses(icon: ChannelPlatform): string {
  return CHANNEL_ICON_BOX_STYLES[icon] || CHANNEL_ICON_BOX_STYLES[ChannelPlatform.Website];
}

export function getSocialPillBorderClasses(icon: ChannelPlatform): string {
  return (
    SOCIAL_PILL_BORDER_STYLES[icon] ||
    'border-[#10B981]/25 dark:border-[#34D399]/30 hover:border-[#10B981]/50 dark:hover:border-[#34D399]/55'
  );
}
