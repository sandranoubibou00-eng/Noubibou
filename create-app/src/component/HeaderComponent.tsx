"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiChevronDown,
  FiGrid,
  FiHeadphones,
  FiHeart,
  FiMapPin,
  FiSearch,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";
import { LuGitCompareArrows } from "react-icons/lu";
import { TbDiscount } from "react-icons/tb";
import { useRouter } from "next/navigation";
import useFavoriteStore from "@/component/BlogCardComponent";
import { ModeToggle } from "@/component/ModeToggle";
import  {state} from "@/component/BlogCardComponent":

type Props = {
  item?: {
    id: string;
    name: string;
  };
  slug?: string;
};

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
  { name: "Shop", href: "/" },
  { name: "Vendors", href: "/" },
  { name: "Mega menu", href: "/" },
  { name: "Blog", href: "/" },
  { name: "Pages", href: "/" },
];

const actionLinks = [
  { label: "Compare", count: 3, icon: LuGitCompareArrows, href: "/" },
  { label: "Wishlist", count: 0, icon: FiHeart, href: "/favorites" },
  { label: "Cart", count: 2, icon: FiShoppingCart, href: "/" },
];

export default function HeaderComponent({ item, slug }: Props) {
  const [showScrollSearch, setShowScrollSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

   const toggleFavorite = useFavoriteStore((recipe) => recipe.toggleFavorite);
   const favorites = useFavoriteStore((recipe) => recipe.favorites);

   const isFavorite = item
  /   favorites.some ((fav?) => fav.id === item.id)
      false;

  useEffect(() => {
    const handleScroll = () => setShowScrollSearch(window.scrollY > 300);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white text-[#253d4e]">
      
      {/* TOP BAR */}
      <div className="border-b border-[#ececec] text-[11px] text-[#7e7e7e]">
        <div className="mx-auto flex max-w-[1440px] justify-between px-3 py-2">
          <div className="flex gap-3">
            <Link href="/">About Us</Link>
            <Link href="/">My Account</Link>
            <Link href="/favorites">Wishlist</Link>
            <Link href="/">Order Tracking</Link>
          </div>
        </div>
      </div>

      
      <div className="border-b border-[#ececec]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-3 py-5 lg:grid-cols-[190px_1fr_auto] lg:items-center">

          <Link href="/" className="text-2xl font-bold text-[#3bb77e]">
            Nest
          </Link>

          
          <div className="flex h-12 items-center border-2 border-[#bce3c9]">
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="flex-1 px-4 outline-none"
            />
            <FiSearch className="mx-4" />
          </div>

        
          <div className="flex items-center gap-4">
            {actionLinks.map((item) => (
              <Link key={item.label} href={item.href} className="relative">
                <item.icon size={22} />
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1 rounded-full">
                  {item.count}
                </span>
              </Link>
            ))}

            <button
              onClick={() => {
                if (!item) return;
                toggleFavorite(item);
              }}
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>

            <button
              onClick={() => slug && router.push(`/create-app/${slug}/favorite`)}
            >
              Favorites
            </button>
          </div>

        </div>
      </div>

      
      <nav className="border-b border-[#ececec]">
        <div className="mx-auto flex max-w-[1440px] gap-6 px-3 py-3">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}