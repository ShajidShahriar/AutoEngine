"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageGallery } from "@/components/views/details/ImageGallery";
import {
  IoChevronBackOutline,
  IoChevronForwardOutline,
  IoShareSocialOutline,
  IoHeartOutline,
  IoHeart,
  IoCalendarOutline,
  IoShieldCheckmarkOutline,
  IoFlashOutline,
  IoInformationCircleOutline,
  IoTimeOutline,
  IoCheckmarkCircleOutline,
} from "react-icons/io5";
import type { Vehicle } from "@/types/vehicle.types";
import type { ReservationReceipt } from "@/types/reservation.types";
import type { TestDriveConfirmation } from "@/types/test-drive.types";
import { apiGet, apiPost } from "@/lib/api-client";
import { useToast } from "@/components/ui/Toast";


interface DetailsViewProps {
  vehicleId: string;
  savedIds: string[];
  onToggleSave: (vehicle: Vehicle) => void;
}


export function DetailsView({
  vehicleId,
  savedIds,
  onToggleSave,
}: DetailsViewProps) {
  const [car, setCar] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Reservation form state
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reserveName, setReserveName] = useState("");
  const [reserveEmail, setReserveEmail] = useState("");
  const [reservePhone, setReservePhone] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [reserveReceipt, setReserveReceipt] =
    useState<ReservationReceipt | null>(null);
  const [isReserving, setIsReserving] = useState(false);
  const [reserveError, setReserveError] = useState<string | null>(null);

  // Test drive form state
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [testDriveLocation, setTestDriveLocation] = useState(
    "Showroom Retrieval (Detroit Headquarters)"
  );
  const [testDriveSuccess, setTestDriveSuccess] =
    useState<TestDriveConfirmation | null>(null);
  const [testDriveError, setTestDriveError] = useState<string | null>(null);

  // Fetch vehicle data
  useEffect(() => {
    const fetchVehicle = async () => {
      setIsLoading(true);
      try {
        const response = await apiGet<Vehicle>(`/vehicles/${vehicleId}`);
        if (response.success && response.data) {
          setCar(response.data);
        }
      } catch {
        // Vehicle not found — will show fallback
      } finally {
        setIsLoading(false);
      }
    };
    fetchVehicle();
  }, [vehicleId]);

  // Simulated days
  const getSimulatedDays = () => {
    const dates = [];
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        dayName: days[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()],
        fullString: `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`,
      });
    }
    return dates;
  };

  const datesList = getSimulatedDays();
  const timesList = ["09:00 AM", "11:00 AM", "01:30 PM", "03:00 PM", "05:00 PM"];

  if (isLoading) {
    return (
      <div className="p-16 text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent animate-spin mx-auto" />
        <p className="text-xs text-on-surface-variant mt-4">Loading vehicle details...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="p-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-on-surface font-sans">Vehicle Not Found</h2>
        <p className="text-xs text-on-surface-variant">This vehicle could not be located in our inventory.</p>
        <Link href="/" className="text-xs text-primary font-bold hover:underline">
          ← Return to Showroom
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(car.id);

  // Reservation submission
  const handleReserveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      setReserveError("Please agree to the security deposit authorization Terms.");
      return;
    }

    setIsReserving(true);
    setReserveError(null);

    try {
      const response = await apiPost<ReservationReceipt>("/reservations", {
        name: reserveName,
        email: reserveEmail,
        phone: reservePhone,
        vehicleId: car.id,
      });

      if (response.success && response.data) {
        setReserveReceipt(response.data);
      } else {
        setReserveError(response.error || "Reservation failed. Please try again.");
      }
    } catch {
      setReserveError("An unexpected error occurred. Please try again.");
    } finally {
      setIsReserving(false);
    }
  };

  // Test drive submission
  const handleBookTestDrive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTimeSlot) {
      setTestDriveError("Please select a convenient time slot.");
      return;
    }

    setTestDriveError(null);

    try {
      const response = await apiPost<TestDriveConfirmation>("/test-drives", {
        vehicleId: car.id,
        date: datesList[selectedDateIndex].fullString,
        timeSlot: selectedTimeSlot,
        location: testDriveLocation,
      });

      if (response.success && response.data) {
        setTestDriveSuccess(response.data);
      } else {
        setTestDriveError(response.error || "Booking failed. Please try again.");
      }
    } catch {
      setTestDriveError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-12 animate-in fade-in duration-300" id="details-view-container">
      {/* Breadcrumb */}
      <div className="flex justify-between items-center border-b border-zinc-200 pb-4 mb-4">
        <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
          <Link href="/" className="hover:text-primary hover:underline">Showroom Inventory</Link>
          <span className="text-zinc-400">/</span>
          <span className="text-zinc-400">{car.category}</span>
          <span className="text-zinc-400">/</span>
          <span className="text-on-surface font-semibold">{car.make} {car.model}</span>
        </div>
        <Link href="/" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
          <IoChevronBackOutline className="w-4 h-4" /> Back to Showroom
        </Link>
      </div>

      {/* Main split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery Panel (Left) */}
        <div className="lg:col-span-7 space-y-4">
          <ImageGallery car={car} />

          {/* Specs Bento */}
          <div className="border-t border-b border-surface-highest py-6 space-y-4">
            <h3 className="text-sm font-black text-on-surface tracking-wider uppercase font-sans">Physical & Tech Highlights</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {car.specs.acceleration && (<div className="py-2 space-y-1"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">0-60 MPH</span><span className="text-lg font-extrabold text-primary font-sans">{car.specs.acceleration}</span></div>)}
              {car.specs.range && (<div className="py-2 space-y-1"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">Target Range</span><span className="text-lg font-extrabold text-primary font-sans">{car.specs.range}</span></div>)}
              {car.specs.horsepower && (<div className="py-2 space-y-1"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">Peak Power</span><span className="text-lg font-extrabold text-primary font-sans">{car.specs.horsepower}</span></div>)}
              {car.specs.chargeTime && (<div className="py-2 space-y-1"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">DC Fast Charge</span><span className="text-sm font-semibold truncate block text-primary font-sans">{car.specs.chargeTime}</span></div>)}
              {car.specs.engine && (<div className="py-2 space-y-1 col-span-2"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">Powertrain</span><span className="text-xs font-bold text-on-surface font-sans">{car.specs.engine}</span></div>)}
              {car.specs.transmission && (<div className="py-2 space-y-1 col-span-2"><span className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase block">Transmission Block</span><span className="text-xs font-bold text-on-surface font-sans">{car.specs.transmission}</span></div>)}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#4A6278] font-sans">{car.year} Release</span>
                <h1 className="text-3xl font-black text-on-surface tracking-tight leading-tight font-serif">{car.make} <span className="font-light text-on-surface-variant">{car.model}</span></h1>
                <p className="text-sm text-on-surface-variant font-medium">{car.trim}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button aria-label={isSaved ? "Remove from saved" : "Save vehicle"} onClick={() => onToggleSave(car)} className={`w-11 h-11 border  flex items-center justify-center transition-transform hover:scale-105 active:scale-95 ${isSaved ? "bg-rose-50 border-rose-200 text-rose-500" : "bg-white border-surface-highest text-on-surface-variant"}`}>{isSaved ? <IoHeart className="w-5 h-5 fill-rose-500 text-rose-500" /> : <IoHeartOutline className="w-5 h-5" />}</button>
                <button aria-label="Share vehicle" onClick={() => { navigator.clipboard.writeText(window.location.href); }} className="w-11 h-11 border border-surface-highest bg-white text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors"><IoShareSocialOutline className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="py-4 border-t border-b border-surface-highest flex justify-between items-center">
              <div><span className="text-[11px] text-[#4A6278] font-bold uppercase tracking-wider block">Est. MSRP Starting From</span><span className="text-2xl font-black text-primary font-serif">${car.price.toLocaleString()}</span></div>
              <div className="text-right"><span className="text-xs text-on-surface uppercase tracking-widest font-medium block mb-0.5">Avail Check Pass</span><span className="text-xs text-on-surface-variant font-medium">1 unit ready for handover</span></div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant font-sans">Key Inclusion Upgrades</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-on-surface-variant font-medium">
              {car.features.map((feat, index) => (
                <li key={index} className="flex items-center gap-2 py-2 border-b border-surface-highest">
                  <IoCheckmarkCircleOutline className="w-4 h-4 text-primary-container shrink-0" /><span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reserve Action */}
          <div className="border border-surface-highest divide-y divide-surface-highest">
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-50 text-orange-600 flex items-center justify-center shrink-0"><IoFlashOutline className="w-5 h-5" /></div>
                <div><h4 className="text-sm font-bold text-on-surface">Secure Commission Booking</h4><p className="text-xs text-on-surface-variant leading-relaxed font-light">Initiate transaction processing instantly. Locks down the vehicle allocation with a fully refundable $1,000 security credit authorization.</p></div>
              </div>
              <button onClick={() => setReservationOpen(true)} className="w-full bg-black hover:bg-zinc-800 text-white py-3.5 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer">Reserve Curated Allocation</button>
            </div>
            <div className="p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A6278]">Looking to personalize your purchase?</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed font-light">Utilize our comprehensive digital configuration workstation. Swap custom paint, wheel sets, interior finishes and add premium safety components.</p>
              <Link href={`/checkout?vehicle=${car.id}`} className="text-xs text-primary hover:text-primary-container font-extrabold flex items-center gap-1.5">Launch Personalization Workstation <IoChevronForwardOutline className="w-4 h-4" /></Link>
            </div>
          </div>

          {/* Test Drive */}
          <div className="border border-surface-highest p-6 space-y-4" id="test-drive-section">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-primary flex items-center justify-center"><IoCalendarOutline className="w-5 h-5" /></div>
              <div><h3 className="text-sm font-bold text-on-surface font-sans">Book Private Handover / Test</h3><p className="text-xs text-on-surface-variant font-light">Schedule an intensive 45-minute flight demonstration.</p></div>
            </div>

            {testDriveSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 space-y-3 text-emerald-800 animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-2"><IoCheckmarkCircleOutline className="w-5 h-5 text-emerald-600" /><span className="font-bold text-xs">Test Flight Confirmed!</span></div>
                <div className="text-xs space-y-1 text-emerald-950 font-sans">
                  <p><strong>Appointment ID:</strong> {testDriveSuccess.confirmationId}</p>
                  <p><strong>DateTime Allocated:</strong> {testDriveSuccess.date} @ {testDriveSuccess.time}</p>
                  <p><strong>Rendevous:</strong> {testDriveSuccess.location}</p>
                </div>
                <button onClick={() => setTestDriveSuccess(null)} className="text-xs text-emerald-900 underline font-bold">Schedule Another Booking</button>
              </div>
            ) : (
              <form onSubmit={handleBookTestDrive} className="space-y-4">
                {testDriveError && <p className="text-xs text-red-600 font-medium">{testDriveError}</p>}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold block">Select Handover Date</span>
                  <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {datesList.map((dt, i) => (
                      <button type="button" key={i} onClick={() => setSelectedDateIndex(i)} className={`pb-2 flex flex-col items-center justify-center gap-0.5 shrink-0 transition-transform border-b-2 ${i === selectedDateIndex ? "border-black text-black scale-[1.02]" : "border-transparent text-on-surface-variant hover:text-black"}`}>
                        <span className="text-[10px] uppercase">{dt.dayName}</span>
                        <span className="text-xs font-bold leading-none font-sans">{dt.dayNum}</span>
                        <span className="text-[9px] uppercase tracking-normal">{dt.month}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold block">Select Time Slot</span>
                  <div className="flex flex-wrap gap-1.5">
                    {timesList.map((tm) => (
                      <button type="button" key={tm} onClick={() => setSelectedTimeSlot(tm)} className={`pb-1 text-xs font-sans font-medium border-b-2 transition-all ${selectedTimeSlot === tm ? "border-black text-black" : "border-transparent text-on-surface-variant hover:text-black"}`}>{tm}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold block">Rendevous Preference</label>
                  <select value={testDriveLocation} onChange={(e) => setTestDriveLocation(e.target.value)} className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs outline-none text-on-surface font-medium focus:border-black">
                    <option value="At-Home Handover (Home Address delivery)">At-Home Drive Handover (Delivery to your driveway)</option>
                    <option value="Showroom Retrieval (Detroit Headquarters)">AutoEngine Showroom Retrieval (Detroit Headquarters)</option>
                    <option value="Munich Design Center Rendevous">Munich Design Center Rendevous (Munich Tech Center)</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-black hover:bg-zinc-800 text-white py-3 font-bold text-xs transition-colors">Book Private Demonstration Appointment</button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* RESERVATION MODAL */}
      {reservationOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white overflow-hidden max-w-lg w-full max-h-[90vh] flex flex-col border border-surface-highest">
            <div className="p-6 bg-surface-low border-b border-surface-highest flex justify-between items-center">
              <div className="flex items-center gap-2"><IoShieldCheckmarkOutline className="w-5 h-5 text-primary" /><h3 className="text-base font-black text-on-surface font-sans">Secure Reservation Booking</h3></div>
              <button aria-label="Close reservation modal" onClick={() => { setReservationOpen(false); setReserveReceipt(null); setReserveError(null); }} className="p-1 hover:bg-surface-high text-on-surface-variant"><IoChevronForwardOutline className="w-5 h-5 rotate-90" /></button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {reserveReceipt ? (
                <div className="space-y-6 animate-in zoom-in-95 duration-200">
                  <div className="text-center space-y-2">
                    <div className="text-emerald-600 flex items-center justify-center mx-auto mb-2"><IoCheckmarkCircleOutline className="w-12 h-12" /></div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#4A6278] block font-sans">Commissioning Locked</span>
                    <h4 className="text-xl font-black text-on-surface font-serif">Allocation Registered Successfully</h4>
                  </div>
                  <div className="bg-surface-low border border-surface-highest p-5 space-y-4 text-xs text-on-surface font-sans">
                    <div className="flex justify-between border-b border-surface-highest pb-2.5"><span className="text-zinc-500">ORDER SEQUENCE:</span><strong className="text-primary">{reserveReceipt.orderNumber}</strong></div>
                    <div className="flex justify-between border-b border-surface-highest pb-2.5"><span className="text-zinc-500">REGISTRANT:</span><span>{reserveReceipt.name}</span></div>
                    <div className="flex justify-between border-b border-surface-highest pb-2.5"><span className="text-zinc-500">EMAIL ACCOUNT:</span><span>{reserveReceipt.email}</span></div>
                    <div className="flex justify-between border-b border-surface-highest pb-2.5"><span className="text-zinc-500">VEHICLE ASSIGNED:</span><span>{reserveReceipt.vehicleSummary}</span></div>
                    <div className="flex justify-between border-b border-surface-highest pb-2.5"><span className="text-zinc-500">BASE VALUE MSRP:</span><span>${reserveReceipt.basePrice.toLocaleString()}</span></div>
                    <div className="flex justify-between border-b border-surface-highest pb-2.5 text-emerald-700"><span>REFUNDABLE DEPOSIT:</span><strong>-${reserveReceipt.securityDeposit.toLocaleString()} (PROCESSED)</strong></div>
                    <div className="flex justify-between"><span className="text-zinc-500">SHIPPING ESTIMATE:</span><span>{reserveReceipt.estimatedDelivery}</span></div>
                  </div>
                  <button onClick={() => { setReservationOpen(false); setReserveReceipt(null); }} className="w-full bg-black text-white py-3 font-bold text-xs">Close</button>
                </div>
              ) : (
                <form onSubmit={handleReserveSubmit} className="space-y-4">
                  {reserveError && <p className="text-xs text-red-600 font-medium bg-red-50 border border-red-200 p-3">{reserveError}</p>}
                  <div className="flex gap-4 p-3.5 bg-blue-50/70 border border-blue-100 items-start">
                    <IoInformationCircleOutline className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-[11px] text-primary/95 leading-relaxed font-medium">Holding this {car.make} allocation requires an immediate authorization of $1,000. This deposit is fully cancellable at any moment.</p>
                  </div>
                  <div className="flex gap-3 items-center bg-surface-low border border-surface-highest p-3">
                    <div className="relative w-16 h-12 shrink-0">
                      <Image src={car.imageUrl} alt="mini" fill className="object-cover border bg-white" />
                    </div>
                    <div><h4 className="text-xs font-bold text-on-surface">{car.year} {car.make} {car.model}</h4><p className="text-[10px] text-on-surface-variant font-sans">Value Base: ${car.price.toLocaleString()}</p></div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider block">Registrant Full Name</label>
                    <input type="text" required placeholder="Shajid Shahriar" value={reserveName} onChange={(e) => setReserveName(e.target.value)} className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs outline-none focus:border-black" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider block">Email Address</label>
                      <input type="email" required placeholder="shajid.shahriar@example.com" value={reserveEmail} onChange={(e) => setReserveEmail(e.target.value)} className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs outline-none focus:border-black" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider block">Phone Connection</label>
                      <input type="tel" required placeholder="+1 (555) 234-8790" value={reservePhone} onChange={(e) => setReservePhone(e.target.value)} className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs outline-none focus:border-black" />
                    </div>
                  </div>
                  <label className="flex gap-2.5 items-start cursor-pointer select-none">
                    <input type="checkbox" required checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-1 accent-primary" />
                    <span className="text-[11px] text-on-surface-variant leading-relaxed">I authorize AutoEngine to hold $1,000 in escrow as a security reserve. This is completely refundable.</span>
                  </label>
                  <button type="submit" disabled={isReserving} className={`w-full py-3 font-bold text-xs tracking-wider uppercase text-white flex items-center justify-center gap-1.5 transition-all ${isReserving ? "bg-zinc-400 cursor-not-allowed" : "bg-black hover:bg-zinc-800"}`}>
                    {isReserving ? (<><IoTimeOutline className="w-4 h-4 animate-spin" /><span>VERIFYING ESCROW INTEGRITY...</span></>) : (<span>SUBMIT $1,000 REFUNDABLE Escrow DEPOSIT</span>)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
