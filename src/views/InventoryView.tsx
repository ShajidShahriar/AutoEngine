"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoHeart, IoHeartOutline, IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import { apiGet } from "@/lib/api-client";
import { useAppContext } from "@/components/providers/AppProvider";
import type { Vehicle } from "@/types/vehicle.types";

export function InventoryView() {
  const { savedVehicles, setSavedVehicles } = useAppContext();
  const savedIds = savedVehicles.map((v) => v.id);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    async function fetchInventory() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await apiGet<Vehicle[]>("/vehicles");
        if (response.success && response.data) {
          setVehicles(response.data);
        } else {
          setError(response.error || "Failed to load inventory");
        }
      } catch (e) {
        setError("Network error loading inventory");
      } finally {
        setIsLoading(false);
      }
    }
    fetchInventory();
  }, []);

  const onToggleSave = (car: Vehicle) => {
    if (savedIds.includes(car.id)) {
      setSavedVehicles(savedVehicles.filter((v) => v.id !== car.id));
    } else {
      setSavedVehicles([...savedVehicles, car]);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(vehicles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentVehicles = vehicles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-24 pt-12 animate-in fade-in duration-300">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight font-serif">
          Full Database Inventory
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto font-light">
          Browse our complete collection of verified allocations. Select a vehicle to view detailed telemetry, specs, and initiate a reservation.
        </p>
      </div>

      {isLoading ? (
        <div className="py-24 text-center">
          <div className="w-10 h-10 border-2 border-black border-t-transparent animate-spin mx-auto" />
        </div>
      ) : error ? (
        <div className="py-24 text-center text-red-500 font-bold">
          {error}
        </div>
      ) : vehicles.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <h3 className="text-2xl font-bold text-gray-900 font-serif">No vehicles available</h3>
        </div>
      ) : (
        <div className="space-y-16">
          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {currentVehicles.map((car) => {
              const isSaved = savedIds.includes(car.id);
              return (
                <div key={car.id} className="group flex flex-col">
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
                      className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors duration-200 z-10"
                    >
                      {isSaved ? <IoHeart className="w-6 h-6 text-rose-500" /> : <IoHeartOutline className="w-6 h-6" />}
                    </button>
                  </div>

                  {/* Specs */}
                  <div className="pt-6 flex flex-col items-center text-center">
                    <Link href={`/vehicles/${car.id}`}>
                      <h3 className="text-2xl font-black text-black hover:opacity-70 transition-opacity cursor-pointer font-serif">
                        {car.make} {car.model}
                      </h3>
                    </Link>
                    <p className="text-xs uppercase tracking-widest text-gray-500 mt-2 font-semibold">
                      {car.year} • {car.category}
                    </p>
                    <div className="w-8 h-[1px] bg-gray-200 my-4" />
                    <p className="text-sm font-bold text-black font-sans">
                      ${car.price.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-sans">
                      {car.miles}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 pt-8 border-t border-gray-100">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-gray-200 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <IoChevronBackOutline className="w-5 h-5 text-gray-800" />
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNumber = i + 1;
                  const isActive = currentPage === pageNumber;
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => handlePageChange(pageNumber)}
                      className={`w-10 h-10 flex items-center justify-center border font-bold text-sm transition-colors rounded-sm ${
                        isActive
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-200 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <IoChevronForwardOutline className="w-5 h-5 text-gray-800" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
