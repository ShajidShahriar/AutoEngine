"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IoCarOutline,
  IoHeartOutline,
  IoHeart,
  IoCartOutline,
  IoMenuOutline,
  IoCloseOutline,
  IoArrowForwardOutline,
} from "react-icons/io5";
import Image from "next/image";
import type { Vehicle } from "@/types/vehicle.types";



import { useAppContext } from "@/components/providers/AppProvider";


const NAV_ITEMS = [
  { href: "/", label: "Explore" },
  { href: "/sell", label: "Sell" },
  { href: "/checkout", label: "Design" },
  { href: "/about", label: "About" },
] as const;


export function Header() {
  const pathname = usePathname();
  const { savedVehicles, removeSaved, checkoutConfigured } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedDropdownOpen, setSavedDropdownOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            id="header-logo-container"
          >
            <IoCarOutline className="w-8 h-8 text-black" />
            <span className="text-2xl font-black tracking-tight text-black uppercase font-serif">
              AutoEngine
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  id={`nav-link-${item.href.replace("/", "") || "home"}`}
                  className={`text-sm tracking-wide transition-all duration-200 uppercase ${active
                    ? "text-black font-semibold border-b border-black pb-1"
                    : "text-gray-500 hover:text-black font-medium"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions Block */}
          <div className="flex items-center gap-5" id="header-actions">
            {/* Saved Dropdown  */}
            <div className="relative">
              <button
                id="btn-saved-favorites"
                onClick={() => setSavedDropdownOpen(!savedDropdownOpen)}
                onBlur={() =>
                  setTimeout(() => setSavedDropdownOpen(false), 200)
                }
                className="relative flex items-center justify-center text-gray-800 hover:text-black transition-colors"
              >
                {savedVehicles.length > 0 ? (
                  <IoHeart className="w-6 h-6 text-black" />
                ) : (
                  <IoHeartOutline className="w-6 h-6" />
                )}
                {savedVehicles.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-black text-white text-[9px] font-bold flex items-center justify-center font-sans">
                    {savedVehicles.length}
                  </span>
                )}
              </button>

              {/* Saved Cars Dropdown */}
              {savedDropdownOpen && (
                <div
                  className="absolute right-0 mt-4 w-80 bg-white shadow-2xl border border-gray-100 z-50 divide-y divide-gray-100 animate-in fade-in duration-150"
                  id="saved-dropdown-menu"
                >
                  <div className="p-4 flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
                      <IoHeart className="w-3.5 h-3.5" />
                      Saved ({savedVehicles.length})
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
                    {savedVehicles.length === 0 ? (
                      <div className="p-6 text-center text-gray-500 text-xs">
                        No saved vehicles.
                      </div>
                    ) : (
                      savedVehicles.map((car) => (
                        <div
                          key={car.id}
                          className="p-3 flex gap-3 hover:bg-gray-50 transition-colors group relative"
                        >
                          <div className="relative w-14 h-10 shrink-0 bg-gray-100">
                            <Image
                              src={car.imageUrl}
                              alt={`${car.make} ${car.model}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-black truncate">
                              {car.year} {car.make} {car.model}
                            </h4>
                            <p className="text-[10px] text-gray-500">
                              {car.miles === "brand new" ? "New" : car.miles} • ${car.price.toLocaleString()}
                            </p>
                            <Link
                              href={`/vehicles/${car.id}`}
                              onClick={() => setSavedDropdownOpen(false)}
                              className="text-[10px] text-black font-semibold hover:underline mt-1 flex items-center gap-0.5"
                            >
                              View details{" "}
                              <IoArrowForwardOutline className="w-2.5 h-2.5" />
                            </Link>
                          </div>
                          <button
                            onMouseDown={(e) => {
                              e.preventDefault();
                              removeSaved(car.id);
                            }}
                            className="p-1 self-start text-gray-400 hover:text-black transition-colors"
                            title="Remove"
                          >
                            <IoCloseOutline className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Design & Cart Shortcut */}
            <Link
              href="/checkout"
              id="btn-nav-checkout"
              className="relative flex items-center justify-center text-gray-800 hover:text-black transition-colors"
            >
              <IoCartOutline className="w-6 h-6" />
              {checkoutConfigured && (
                <span className="w-2 h-2 rounded-full bg-black absolute top-0 right-0 animate-pulse" />
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-800 hover:text-black flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <IoCloseOutline className="w-7 h-7" />
              ) : (
                <IoMenuOutline className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1 shadow-inner animate-in slide-in-from-top duration-200">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full text-left px-4 py-4 text-sm uppercase tracking-wide font-semibold transition-all flex items-center justify-between border-b border-gray-50 ${active
                  ? "text-black"
                  : "text-gray-500 hover:text-black"
                  }`}
              >
                <span>{item.label}</span>
                <IoArrowForwardOutline className="w-4 h-4 opacity-50" />
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
