"use client";

import React, { useState, useMemo } from "react";
import {
  IoCartOutline,
  IoCardOutline,
  IoCheckmarkCircleOutline,
  IoTimeOutline,
  IoPrintOutline,
} from "react-icons/io5";
import { VEHICLES_DATA } from "@/data/seed";
import Image from "next/image";


interface CheckoutViewProps {
  vehicleId: string | null;
  onSetCheckoutConfigured: (configured: boolean) => void;
}

type PaintColor = "cobalt" | "obsidian" | "glacier";
type InteriorType = "charcoal" | "tuscan" | "bordeaux";
type WheelType = "aero" | "turbine" | "forge";
type PaymentOption = "finance" | "wire";
type PaymentPhase = "unopened" | "scoring" | "verifying" | "success";


export function CheckoutView({
  vehicleId,
  onSetCheckoutConfigured,
}: CheckoutViewProps) {
  const selectedId = vehicleId || "audi-rs";
  const baseCar =
    VEHICLES_DATA.find((c) => c.id === selectedId) || VEHICLES_DATA[0];

  // Configurator state
  const [paintColor, setPaintColor] = useState<PaintColor>("cobalt");
  const [interiorLeat, setInteriorLeat] = useState<InteriorType>("charcoal");
  const [wheelType, setWheelType] = useState<WheelType>("aero");

  // Add-ons
  const [fsdActive, setFsdActive] = useState(false);
  const [warrantyActive, setWarrantyActive] = useState(false);
  const [protectionActive, setProtectionActive] = useState(false);

  // Payment
  const [paymentOption, setPaymentOption] = useState<PaymentOption>("finance");
  const [paymentPhase, setPaymentPhase] = useState<PaymentPhase>("unopened");

  // Pricing formula
  const pricingDetails = useMemo(() => {
    const baseVal = baseCar.price;

    const paintName: Record<PaintColor, string> = {
      cobalt: "Midnight Cobalt Metallic",
      obsidian: "Obsidian Black Pearl",
      glacier: "Alpine Glacier White",
    };
    const paintPrices: Record<PaintColor, number> = { cobalt: 0, obsidian: 1200, glacier: 800 };
    const paintPrice = paintPrices[paintColor];

    const interiorName: Record<InteriorType, string> = {
      charcoal: "Carbon Vegan Leather (Included)",
      tuscan: "Tuscan Cream Alcantara Upgrade",
      bordeaux: "Bordeaux Crimson Nappa",
    };
    const interiorPrices: Record<InteriorType, number> = { charcoal: 0, tuscan: 1500, bordeaux: 2800 };
    const interiorPrice = interiorPrices[interiorLeat];

    const wheelName: Record<WheelType, string> = {
      aero: '19in Aero Efficiency Alloys',
      turbine: '20in Performance Turbine Jet-Sets',
      forge: '21in Track forged Sport-Sets',
    };
    const wheelPrices: Record<WheelType, number> = { aero: 0, turbine: 2200, forge: 3800 };
    const wheelPrice = wheelPrices[wheelType];

    const fsdVal = fsdActive ? 8000 : 0;
    const warrantyVal = warrantyActive ? 2400 : 0;
    const protectionVal = protectionActive ? 1200 : 0;

    const subtotal = baseVal + paintPrice + interiorPrice + wheelPrice + fsdVal + warrantyVal + protectionVal;
    const shippingFee = 1200;
    const taxes = Math.round(subtotal * 0.082);
    const finalInvoiceTotal = subtotal + shippingFee + taxes;
    const monthlyRate = Math.round((finalInvoiceTotal / 60) * 1.12);

    return {
      paintName: paintName[paintColor],
      paintPrice,
      interiorName: interiorName[interiorLeat],
      interiorPrice,
      wheelName: wheelName[wheelType],
      wheelPrice,
      fsdVal,
      warrantyVal,
      protectionVal,
      subtotal,
      shippingFee,
      taxes,
      finalInvoiceTotal,
      monthlyRate,
    };
  }, [baseCar, paintColor, interiorLeat, wheelType, fsdActive, warrantyActive, protectionActive]);

  const getColorBgCode = () => {
    switch (paintColor) {
      case "cobalt": return "bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 border-blue-500/30";
      case "obsidian": return "bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border-zinc-800";
      case "glacier": return "bg-gradient-to-tr from-zinc-200 via-slate-100 to-zinc-200 border-zinc-300";
    }
  };

  const getColorThemeText = () => paintColor === "glacier" ? "text-zinc-900" : "text-white";

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentPhase("scoring");
    onSetCheckoutConfigured(true);
    setTimeout(() => {
      setPaymentPhase("verifying");
      setTimeout(() => setPaymentPhase("success"), 2000);
    }, 1800);
  };

  const receiptNumber = useMemo(
    () => `AE-INV-${Math.floor(100000 + Math.random() * 900000)}`,
    [paymentPhase]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-24 pt-6 animate-in fade-in duration-300" id="checkout-view-container">
      <div>
        <h1 className="text-2xl font-black text-on-surface tracking-tight font-serif">Automobile Personalization & Purchase Lab</h1>
        <p className="text-xs text-on-surface-variant font-light">Swap physical alloys, custom interior cabins and commission premium add-on technology.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Configurator (Left) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          {/* Paint Render Stage */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider block font-sans">Personalized Visual Stage Finish</span>
            <div className={`relative aspect-[16/10] overflow-hidden p-8 flex flex-col justify-between transition-all duration-500 ${getColorBgCode()}`}>
              <div className="flex justify-between items-start z-10">
                <div>
                  <span className={`text-[10px] font-sans tracking-widest font-extrabold uppercase ${paintColor === "glacier" ? "text-[#4A6278]" : "text-zinc-400"}`}>Visualizing Specifications</span>
                  <h2 className={`font-serif text-xl font-bold truncate ${getColorThemeText()}`}>{baseCar.year} {baseCar.make} {baseCar.model}</h2>
                </div>
                <span className={`font-sans text-xs font-black backdrop-blur-md ${paintColor === "glacier" ? "text-zinc-800" : "text-white"}`}>{pricingDetails.paintName}</span>
              </div>
              <div className="relative w-full h-48 flex justify-center items-center py-6 z-10 transition-transform duration-500 hover:scale-[1.02]">
                <Image src={baseCar.imageUrl} alt={baseCar.model} fill className={`object-contain drop-shadow-[0_25px_20px_rgba(0,0,0,0.65)] ${paintColor === "cobalt" ? "hue-rotate-15 contrast-[1.05]" : paintColor === "obsidian" ? "brightness-50 grayscale contrast-125" : "brightness-[1.1] grayscale hover:brightness-[1.05]"}`} />
              </div>
              <div className="flex justify-between items-end z-10">
                <div className="space-y-1 text-[9px] text-zinc-400 font-sans"><p>WHEELS: {pricingDetails.wheelName}</p><p>CABIN: {pricingDetails.interiorName}</p></div>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 font-extrabold text-[10px] tracking-wider uppercase animate-pulse font-sans">Ready to Deliver</span>
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(255,255,255,0.06),transparent)] pointer-events-none" />
            </div>
          </div>

          {/* Controls Panel */}
          <div className="py-8 space-y-6">
            {/* Paint */}
            <div className="space-y-3">
              <label className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider block">1. Exterior Paints Selection</label>
              <div className="grid grid-cols-3 gap-3">
                {([
                  { id: "cobalt" as const, label: "Midnight Cobalt", colorText: "bg-blue-600", val: "Included" },
                  { id: "obsidian" as const, label: "Obsidian Pearl", colorText: "bg-zinc-950", val: "+$1,200" },
                  { id: "glacier" as const, label: "Alpine Glacier", colorText: "bg-slate-100 border border-zinc-200", val: "+$800" },
                ]).map((paint) => (
                  <button key={paint.id} onClick={() => setPaintColor(paint.id)} className={`p-3 border flex flex-col justify-between h-20 transition-all ${paintColor === paint.id ? "border-primary bg-primary/5" : "border-surface-highest hover:bg-surface-low"}`}>
                    <div className="flex items-center gap-2"><span className={`w-4 h-4  ${paint.colorText}`} /><span className="text-xs font-bold text-on-surface truncate">{paint.label}</span></div>
                    <span className="text-[10px] text-[#4A6278] font-sans">{paint.val}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Interior */}
            <div className="space-y-3">
              <label className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider block">2. Passenger Cabins Leather</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {([
                  { id: "charcoal" as const, label: "Charcoal Vegan", priceText: "Included", desc: "Recycled black fibers" },
                  { id: "tuscan" as const, label: "Cream Alcantara", priceText: "+$1,500", desc: "Italian luxury microfiber" },
                  { id: "bordeaux" as const, label: "Bordeaux Nappa", priceText: "+$2,800", desc: "Premium micro-knit crimson" },
                ]).map((int) => (
                  <button key={int.id} onClick={() => setInteriorLeat(int.id)} className={`p-3 border flex flex-col justify-between h-20 transition-all ${interiorLeat === int.id ? "border-primary bg-primary/5" : "border-surface-highest hover:bg-surface-low"}`}>
                    <div><span className="text-xs font-extrabold text-on-surface block leading-tight">{int.label}</span><span className="text-[9px] text-zinc-400 font-light block mt-0.5 leading-tight">{int.desc}</span></div>
                    <span className="text-[10px] font-bold text-primary font-sans">{int.priceText}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Wheels */}
            <div className="space-y-3">
              <label className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider block">3. Performance Alloy Wheels</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {([
                  { id: "aero" as const, label: '19" Aero Efficiency', priceText: "Included", desc: "Minimal coefficient friction" },
                  { id: "turbine" as const, label: '20" Turbine Alloys', priceText: "+$2,200", desc: "Anthracite styling vanes" },
                  { id: "forge" as const, label: '21" Forged Track-set', priceText: "+$3,800", desc: "Lightweight titanium finish" },
                ]).map((wh) => (
                  <button key={wh.id} onClick={() => setWheelType(wh.id)} className={`p-3 border text-left flex flex-col justify-between h-20 transition-all ${wheelType === wh.id ? "border-primary bg-primary/5" : "border-surface-highest hover:bg-surface-low"}`}>
                    <div><span className="text-xs font-extrabold text-on-surface block leading-tight">{wh.label}</span><span className="text-[9px] text-zinc-400 font-light block mt-0.5 leading-tight">{wh.desc}</span></div>
                    <span className="text-[10px] font-bold text-primary font-sans">{wh.priceText}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Add-ons */}
            <div className="space-y-3">
              <label className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider block">4. Secure Premium Assurance & Add-Ons</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className={`p-3.5  border flex gap-3 items-start select-none cursor-pointer transition-colors ${fsdActive ? "bg-primary/5 border-primary" : "bg-white border-surface-highest hover:bg-surface-low"}`}>
                  <input type="checkbox" checked={fsdActive} onChange={(e) => setFsdActive(e.target.checked)} className="mt-0.5 accent-primary" />
                  <div><span className="text-xs font-bold text-on-surface block">Autonomous Drone</span><span className="text-[10px] text-[#4A6278] font-semibold leading-none block mt-0.5 font-sans">+$8,000</span><span className="text-[9px] text-zinc-400 block mt-1 leading-relaxed font-light">Autonomous pilot sensor sets</span></div>
                </label>
                <label className={`p-3.5  border flex gap-3 items-start select-none cursor-pointer transition-colors ${warrantyActive ? "bg-primary/5 border-primary" : "bg-white border-surface-highest hover:bg-surface-low"}`}>
                  <input type="checkbox" checked={warrantyActive} onChange={(e) => setWarrantyActive(e.target.checked)} className="mt-0.5 accent-primary" />
                  <div><span className="text-xs font-bold text-on-surface block">7-Yr Core Warranty</span><span className="text-[10px] text-[#4A6278] font-semibold leading-none block mt-0.5 font-sans">+$2,400</span><span className="text-[9px] text-zinc-400 block mt-1 leading-relaxed font-light">Bumper-to-battery reassurance</span></div>
                </label>
                <label className={`p-3.5  border flex gap-3 items-start select-none cursor-pointer transition-colors ${protectionActive ? "bg-primary/5 border-primary" : "bg-white border-surface-highest hover:bg-surface-low"}`}>
                  <input type="checkbox" checked={protectionActive} onChange={(e) => setProtectionActive(e.target.checked)} className="mt-0.5 accent-primary" />
                  <div><span className="text-xs font-bold text-on-surface block">Ceramic Shield Film</span><span className="text-[10px] text-[#4A6278] font-semibold leading-none block mt-0.5 font-sans">+$1,200</span><span className="text-[9px] text-zinc-400 block mt-1 leading-relaxed font-light">Self-healing gloss paint shield</span></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary (Right) */}
        <div className="lg:col-span-5">
          <div className="bg-black text-white p-6 sm:p-8 space-y-6 sticky top-24">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2"><IoCartOutline className="w-5 h-5 text-[#1D4E89]" /><h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-sans">Digital Order Invoice</h3></div>
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest font-sans">SECURE PORT</span>
            </div>
            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-start"><span className="text-zinc-400">Base Unit Value MSRP ({baseCar.make}):</span><span className="font-sans">${baseCar.price.toLocaleString()}</span></div>
              {pricingDetails.paintPrice > 0 && <div className="flex justify-between items-center text-zinc-400"><span>Paint ({pricingDetails.paintName}):</span><span className="text-zinc-300 font-sans">+${pricingDetails.paintPrice.toLocaleString()}</span></div>}
              {pricingDetails.interiorPrice > 0 && <div className="flex justify-between items-center text-zinc-400"><span>Interior Cabin Leather upgrade:</span><span className="text-zinc-300 font-sans">+${pricingDetails.interiorPrice.toLocaleString()}</span></div>}
              {pricingDetails.wheelPrice > 0 && <div className="flex justify-between items-center text-zinc-400"><span>Performance Alloy Wheels upgrade:</span><span className="text-zinc-300 font-sans">+${pricingDetails.wheelPrice.toLocaleString()}</span></div>}
              {fsdActive && <div className="flex justify-between items-center text-zinc-400"><span>Autonomous Drone Pilot:</span><span className="text-zinc-300 font-sans">+$8,000</span></div>}
              {warrantyActive && <div className="flex justify-between items-center text-zinc-400"><span>7-Year Bumper Core Protection:</span><span className="text-zinc-300 font-sans">+$2,400</span></div>}
              {protectionActive && <div className="flex justify-between items-center text-zinc-400"><span>Polyurethane Ceramic Paint Layer:</span><span className="text-zinc-300 font-sans">+$1,200</span></div>}
              <div className="border-t border-zinc-800 my-4 pt-4 space-y-2">
                <div className="flex justify-between items-center text-zinc-400"><span>Showroom Delivery Fee:</span><span className="font-sans">${pricingDetails.shippingFee.toLocaleString()}</span></div>
                <div className="flex justify-between items-center text-zinc-400"><span>Estimated Taxes & Registration:</span><span className="font-sans">${pricingDetails.taxes.toLocaleString()}</span></div>
              </div>
              <div className="border-t-2 border-dashed border-zinc-800 pt-4 flex justify-between items-end">
                <div><span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Estimated Total Balance</span><span className="text-xs text-[#4A6278] font-bold block leading-none font-sans">All taxes included</span></div>
                <span className="text-xl sm:text-2xl font-black text-white font-serif">${pricingDetails.finalInvoiceTotal.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 space-y-3">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider block">Choose Funding Framework</span>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setPaymentOption("finance")} className={`p-3 border-b text-left flex flex-col justify-between h-18 transition-colors ${paymentOption === "finance" ? "border-primary-container bg-primary-container/10" : "border-zinc-800 hover:bg-zinc-900"}`}>
                  <span className="text-xs font-bold block text-zinc-200">Flex Finance</span>
                  <span className="text-[10px] text-zinc-400 block mt-1 font-sans">Est. ${pricingDetails.monthlyRate.toLocaleString()}/mo</span>
                </button>
                <button type="button" onClick={() => setPaymentOption("wire")} className={`p-3 border-b text-left flex flex-col justify-between h-18 transition-colors ${paymentOption === "wire" ? "border-primary-container bg-primary-container/10" : "border-zinc-800 hover:bg-zinc-900"}`}>
                  <span className="text-xs font-bold block text-zinc-200">Cash / Wire</span>
                  <span className="text-[10px] text-zinc-400 block mt-1 font-sans">Single payout wire</span>
                </button>
              </div>
            </div>
            <button onClick={handleCheckoutSubmit} className="w-full bg-[#1D4E89] hover:bg-blue-600 text-white py-3.5 font-bold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
              <IoCardOutline className="w-4 h-4" /><span>Proceed to Immediate Acquisition</span>
            </button>
            <div className="flex gap-2 items-center justify-center text-[10px] text-zinc-500 font-sans"><IoTimeOutline className="w-3.5 h-3.5" /><span>Digital purchase complies with SEC requirements.</span></div>
          </div>
        </div>
      </div>

      {/* CHECKOUT PROGRESS MODAL */}
      {paymentPhase !== "unopened" && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full max-h-[90vh] flex flex-col border border-surface-highest">
            <div className="p-6 bg-surface-low border-b border-surface-highest flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2 font-sans"><IoCartOutline className="w-4 h-4 text-primary" /> AutoEngine Digital Acquisition Gateway</span>
              {paymentPhase === "success" && <button onClick={() => setPaymentPhase("unopened")} className="text-xs text-on-surface-variant font-bold hover:underline">Close</button>}
            </div>
            <div className="p-6 overflow-y-auto">
              {paymentPhase === "scoring" && (
                <div className="text-center py-12 space-y-6 animate-pulse">
                  <div className="w-14 h-14 border-4 border-amber-500 border-t-transparent animate-spin mx-auto" />
                  <div className="space-y-2"><span className="text-[10px] uppercase tracking-widest text-amber-600 block font-bold font-sans">STAGE 1 of 2: RISK SCORING</span><h3 className="text-lg font-black text-on-surface font-sans">Validating Credit Score Registry...</h3></div>
                  <div className="w-full bg-surface-high h-2 overflow-hidden max-w-xs mx-auto"><div className="bg-amber-500 h-full w-[65%]" /></div>
                </div>
              )}
              {paymentPhase === "verifying" && (
                <div className="text-center py-12 space-y-6 animate-pulse">
                  <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent animate-spin mx-auto" />
                  <div className="space-y-2"><span className="text-[10px] uppercase tracking-widest text-[#4A6278] block font-bold font-sans">STAGE 2 of 2: ESCROW CLEARING</span><h3 className="text-lg font-black text-on-surface font-sans">Clearing Instant Bank Wire...</h3></div>
                  <div className="w-full bg-surface-high h-2 overflow-hidden max-w-xs mx-auto"><div className="bg-blue-600 h-full w-[85%] animate-pulse" /></div>
                </div>
              )}
              {paymentPhase === "success" && (
                <div className="space-y-6 animate-in zoom-in-95 duration-200">
                  <div className="text-center space-y-1">
                    <div className="w-14 h-14 bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2"><IoCheckmarkCircleOutline className="w-8 h-8" /></div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 block font-sans">Acquisition Approved</span>
                    <h3 className="text-lg font-black text-on-surface font-sans">Invoice Order Commissioned</h3>
                  </div>
                  <div className="border border-surface-highest bg-surface-bright p-5 space-y-4 text-xs font-sans">
                    <div className="flex justify-between items-center text-[10px] text-[#4A6278] pb-2 border-b border-surface-low"><span>DOC: DEED OF DIGITAL SALE</span><span>{receiptNumber}</span></div>
                    <div className="divide-y divide-surface-low space-y-2 text-on-surface font-sans">
                      <div className="flex justify-between pt-2"><span className="text-zinc-500">Curated Machine:</span><span>{baseCar.year} {baseCar.make} {baseCar.model}</span></div>
                      <div className="flex justify-between pt-2"><span className="text-zinc-500">Visual Finish:</span><span>{pricingDetails.paintName}</span></div>
                      <div className="flex justify-between pt-2"><span className="text-zinc-500">Cabin Leather:</span><span>{pricingDetails.interiorName}</span></div>
                      <div className="flex justify-between pt-2"><span className="text-zinc-500">Alloy Wheelset:</span><span>{pricingDetails.wheelName}</span></div>
                      <div className="flex justify-between pt-2"><span className="text-zinc-500">Funding Plan:</span><span className="uppercase">{paymentOption === "finance" ? "Flex Finance Program" : "Direct wire"}</span></div>
                      <div className="flex justify-between pt-2 text-[#4A6278] font-bold"><span>Total Invoice Amount:</span><span>${pricingDetails.finalInvoiceTotal.toLocaleString()}</span></div>
                      {paymentOption === "finance" && <div className="flex justify-between pt-2 text-emerald-700 font-bold"><span>Structured Monthly rate:</span><span>${pricingDetails.monthlyRate.toLocaleString()} / mo</span></div>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => window.print()} className="flex-1 bg-surface-low hover:bg-surface-high border border-surface-highest text-on-surface py-3 font-bold text-xs flex items-center justify-center gap-1.5"><IoPrintOutline className="w-3.5 h-3.5" /><span>Print Document</span></button>
                    <button onClick={() => setPaymentPhase("unopened")} className="flex-1 bg-primary hover:bg-[#1D4E89] text-white py-3 font-bold text-xs">Close</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
