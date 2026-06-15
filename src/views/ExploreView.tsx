"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  IoSearchOutline,
  IoHeartOutline,
  IoHeart,
  IoShieldCheckmarkOutline,
  IoReloadOutline,
  IoKeyOutline,
  IoFilterOutline,
  IoArrowForwardOutline,
  IoCloseOutline,
} from "react-icons/io5";
import type { Vehicle } from "@/types/vehicle.types";
import { CATEGORIES_DATA } from "@/data/seed";
import Image from "next/image";
import { apiGet } from "@/lib/api-client";
import { useToast } from "@/components/ui/Toast";


interface ExploreViewProps {
  savedIds: string[];
  onToggleSave: (vehicle: Vehicle) => void;
}


export function ExploreView({ savedIds, onToggleSave }: ExploreViewProps) {
  const { showToast } = useToast();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(150000);

  // Fetch vehicles from API whenever filters change
  useEffect(() => {
    const fetchVehicles = async () => {
      setIsLoading(true);
      try {
        const params: Record<string, string | number | undefined> = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedCategory) params.category = selectedCategory;
        if (maxPrice < 150000) params.maxPrice = maxPrice;

        const response = await apiGet<Vehicle[]>("/vehicles", params);
        if (response.success && response.data) {
          setVehicles(response.data);
        }
      } catch {
        showToast("Failed to load vehicles. Please try again.", "info");
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce search queries
    const timer = setTimeout(fetchVehicles, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, maxPrice, showToast]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setMaxPrice(150000);
  };

  return (
    <div
      id="explore-view-container"
      className="space-y-0 pb-20 animate-in fade-in duration-300 bg-white"
    >
      {/* 1. Immersive Cinematic Hero */}
      <section
        className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-black text-white py-32 sm:py-40 px-4 sm:px-6 lg:px-8 mt-[-40px] overflow-hidden"
        id="hero-banner-section"
      >
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        >
          <source src="/videos/hero-car.mp4" type="video/mp4" />
        </video>

        <div className="relative max-w-4xl mx-auto text-center space-y-10 z-10">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.1] font-serif">
            Experience the <br className="hidden sm:inline" />
            Ultimate Drive.
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Acquire pristine electric and performance machines through our
            secure digital order framework. Fully inspected, warrantied, and
            ready for commissioning.
          </p>

          {/* Search Box Widget */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="p-2 border-b border-gray-600 flex flex-col md:flex-row gap-2 items-stretch text-white">
              <div className="flex-1 flex items-center gap-3 px-2">
                <IoSearchOutline className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search Models..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2.5 text-base bg-transparent outline-none text-white placeholder:text-gray-600 font-sans"
                />
                {searchQuery && (
                  <button
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="p-1 hover:bg-gray-800"
                  >
                    <IoCloseOutline className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Active criteria pills */}
            {(selectedCategory || searchQuery || maxPrice < 150000) && (
              <div className="flex justify-center items-center gap-4 mt-6 flex-wrap">
                <button
                  onClick={resetFilters}
                  className="text-xs text-gray-400 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1"
                >
                  <IoCloseOutline /> Clear Filters
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* 2. Minimalist Categories (Tabs) */}
      <section className="border-b border-gray-200 py-6" id="category-tabs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-6 sm:space-x-12 overflow-x-auto no-scrollbar pb-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`whitespace-nowrap uppercase tracking-widest text-xs font-semibold pb-1 transition-all ${selectedCategory === null
                  ? "text-black border-b-2 border-black"
                  : "text-gray-400 hover:text-black border-b-2 border-transparent"
                }`}
            >
              All Models
            </button>
            {CATEGORIES_DATA.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`category-tab-${cat.id}`}
                  onClick={() =>
                    setSelectedCategory(isSelected ? null : cat.id)
                  }
                  className={`whitespace-nowrap uppercase tracking-widest text-xs font-semibold pb-1 transition-all ${isSelected
                      ? "text-black border-b-2 border-black"
                      : "text-gray-400 hover:text-black border-b-2 border-transparent"
                    }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Vehicle Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12" id="trending-catalog-section">
        <div className="text-center">
          <h2 className="text-4xl font-black text-black tracking-tight font-serif">
            Our Models
          </h2>
        </div>

        {isLoading ? (
          <div className="p-12 text-center">
            <div className="w-10 h-10 border-2 border-black border-t-transparent animate-spin mx-auto" />
          </div>
        ) : vehicles.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <IoFilterOutline className="w-8 h-8 text-gray-300 mx-auto" />
            <h3 className="text-2xl font-bold text-gray-900 font-serif">
              No models found
            </h3>
            <button
              onClick={resetFilters}
              className="mt-4 border-b border-black text-black uppercase tracking-widest text-xs font-bold pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {vehicles.slice(0, 6).map((car) => {
              const isSaved = savedIds.includes(car.id);
              return (
                <div
                  key={car.id}
                  id={`car-card-${car.id}`}
                  className="group flex flex-col"
                >
                  {/* Photo cover */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-gray-50 flex items-center justify-center">
                    <Link href={`/vehicles/${car.id}`} className="absolute inset-0 z-0">
                      <Image
                        src={car.imageUrl}
                        alt={`${car.make} ${car.model}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain p-8 group-hover:scale-[1.03] transition-transform duration-700 drop-shadow-xl mix-blend-multiply"
                      />
                    </Link>
                    <button
                      aria-label={isSaved ? "Remove from Saved" : "Save Vehicle"}
                      onClick={() => onToggleSave(car)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors duration-200"
                      title={isSaved ? "Remove from Saved" : "Save Vehicle"}
                    >
                      {isSaved ? (
                        <IoHeart className="w-6 h-6 text-rose-500" />
                      ) : (
                        <IoHeartOutline className="w-6 h-6" />
                      )}
                    </button>
                  </div>

                  {/* Minimal Specs */}
                  <div className="pt-6 flex flex-col items-center text-center">
                    <Link href={`/vehicles/${car.id}`}>
                      <h3 className="text-2xl font-black text-black hover:opacity-70 transition-opacity cursor-pointer font-serif">
                        {car.make} {car.model}
                      </h3>
                    </Link>
                    <p className="text-xs uppercase tracking-widest text-gray-500 mt-2 font-semibold">
                      {car.year} • {car.category}
                    </p>
                    <p className="text-lg font-light text-black mt-3 font-sans">
                      ${car.price.toLocaleString()}
                    </p>
                    <Link
                      href={`/vehicles/${car.id}`}
                      className="mt-5 text-sm text-[#0066cc] font-semibold hover:underline decoration-[#0066cc] underline-offset-4"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {vehicles.length > 0 && (
          <div className="flex justify-center pt-8">
            <Link href="/inventory" className="border border-black text-black hover:bg-black hover:text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-colors">
              Show Full Inventory
            </Link>
          </div>
        )}
      </section>

      <section
        className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] bg-black text-white py-24 px-4 sm:px-6 lg:px-8 mt-12"
        id="advantage-section"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight font-serif">
              Actions and offers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="flex flex-col items-center text-center space-y-6 group cursor-pointer">
              <IoShieldCheckmarkOutline className="w-12 h-12 text-gray-300 group-hover:text-white transition-colors" />
              <h3 className="text-2xl font-black font-serif">
                Certified Quality
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
                Comprehensive multi-point diagnostic check by independent Master Technicians.
              </p>
              <div className="text-sm border-b border-gray-600 group-hover:border-white pb-1 flex items-center gap-2 transition-colors">
                Discover more <IoArrowForwardOutline />
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-6 group cursor-pointer">
              <IoReloadOutline className="w-12 h-12 text-gray-300 group-hover:text-white transition-colors" />
              <h3 className="text-2xl font-black font-serif">
                7-Day Return
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
                Integrate into your fleet. If it doesn&apos;t align, we coordinate a full refund.
              </p>
              <div className="text-sm border-b border-gray-600 group-hover:border-white pb-1 flex items-center gap-2 transition-colors">
                Discover more <IoArrowForwardOutline />
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-6 group cursor-pointer">
              <IoKeyOutline className="w-12 h-12 text-gray-300 group-hover:text-white transition-colors" />
              <h3 className="text-2xl font-black font-serif">
                Direct Financing
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xs">
                Skip traditional finance desks with competitive, pre-approved loan structures.
              </p>
              <div className="text-sm border-b border-gray-600 group-hover:border-white pb-1 flex items-center gap-2 transition-colors">
                Discover more <IoArrowForwardOutline />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
