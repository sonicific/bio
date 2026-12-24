"use client";

import type { CategoryIconType } from "@/lib/category-icons";
import {
  Baby,
  BookOpen,
  Car,
  Coffee,
  Dices,
  Dumbbell,
  Flame,
  Heart,
  Home,
  Leaf,
  Monitor,
  Music,
  PawPrint,
  Shirt,
  Smartphone,
  Utensils,
} from "lucide-react";

interface CategoryBadgeIconProps {
  category: CategoryIconType;
  className?: string;
}

/**
 * Renders the vector icon for a given `CategoryIconType` (selected via Sheet Col 4).
 */
export function CategoryBadgeIcon({
  category,
  className = "w-3.5 h-3.5 text-white",
}: CategoryBadgeIconProps) {
  switch (category) {
    case "tech":
      return <Smartphone className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "craft":
      // Yarn ball / floral craft emblem matching the CrochetAura badge
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="7" />
          <path d="M6.8 8.2c3.2 1.2 6.8 1.2 10.4 0" />
          <path d="M6.8 15.8c3.2-1.2 6.8-1.2 10.4 0" />
          <path d="M9.5 5.4c1.6 4.2 1.6 9 0 13.2" />
          <path d="M14.5 5.4c-1.6 4.2-1.6 9 0 13.2" />
        </svg>
      );
    case "coffee":
      return <Coffee className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "home":
      return <Home className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "food":
      return <Utensils className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "fitness":
      return <Dumbbell className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "beauty":
      return <Leaf className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "gift":
      return <Heart className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "sports":
      // Pickleball / racket paddle emblem matching the PickleGrip badge
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="6" y="3.5" width="10" height="12" rx="4.5" transform="rotate(-18 11 9.5)" />
          <path d="M14.5 14.5 18.5 20" />
          <circle cx="18.5" cy="7.5" r="2" />
        </svg>
      );
    case "gaming":
      return <Dices className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "fashion":
      return <Shirt className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "desk":
      return <Monitor className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "pets":
      return <PawPrint className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "baby":
      return <Baby className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "books":
      return <BookOpen className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "music":
      return <Music className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "auto":
      return <Car className={className} strokeWidth={2.2} aria-hidden="true" />;
    case "deals":
    default:
      return <Flame className={className} strokeWidth={2.2} aria-hidden="true" />;
  }
}
