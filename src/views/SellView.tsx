"use client";

import React, { useState } from "react";
import {
  IoSpeedometerOutline,
  IoSparklesOutline,
  IoStar,
  IoCheckmarkCircleOutline,
  IoCalculatorOutline,
  IoRefreshOutline,
  IoBusinessOutline,
} from "react-icons/io5";
import { SUCCESS_STORIES } from "@/data/seed";
import { apiPost } from "@/lib/api-client";
import type { ValuationResult } from "@/types/valuation.types";
import type { VehicleCondition } from "@/types/valuation.types";


export function SellView() {
  // Inputs state
  const [plate, setPlate] = useState("");
  const [carState, setCarState] = useState("MI");
  const [mileage, setMileage] = useState<number>(35000);
  const [condition, setCondition] = useState<VehicleCondition>("Great");
  const [carYear, setCarYear] = useState<number>(2020);
  const [carMake, setCarMake] = useState("BMW");
  const [carModel, setCarModel] = useState("3-Series");

  // Computation state
  const [calculationState, setCalculationState] = useState<
    "idle" | "loading" | "calculated"
  >("idle");
  const [valuationResult, setValuationResult] =
    useState<ValuationResult | null>(null);
  const [valuationError, setValuationError] = useState<string | null>(null);

  // Inspection booking state
  const [inspectionBooked, setInspectionBooked] = useState(false);
  const [inspectionPhone, setInspectionPhone] = useState("");

  // Handle valuation via API
  const handleCalculateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalculationState("loading");
    setValuationError(null);

    try {
      const response = await apiPost<ValuationResult>("/valuations", {
        make: carMake,
        model: carModel,
        year: carYear,
        mileage,
        condition,
        plate: plate || undefined,
        state: carState || undefined,
      });

      if (response.success && response.data) {
        setValuationResult(response.data);
        setCalculationState("calculated");
      } else {
        setValuationError(
          response.error || "Valuation failed. Please try again."
        );
        setCalculationState("idle");
      }
    } catch {
      setValuationError("An unexpected error occurred. Please try again.");
      setCalculationState("idle");
    }
  };

  const handleBookInspection = (e: React.FormEvent) => {
    e.preventDefault();
    setInspectionBooked(true);
  };

  const resetValuation = () => {
    setCalculationState("idle");
    setInspectionBooked(false);
    setValuationResult(null);
    setValuationError(null);
    setPlate("");
  };

  return (
    <div
      id="sell-view-container"
      className="space-y-16 pb-24 animate-in fade-in duration-300"
    >
      {/* 1. Hero */}
      <section
        className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] overflow-hidden bg-black text-white p-8 sm:p-14"
        id="sell-hero-section"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        <div className="absolute -top-40 right-1/4 w-[500px] h-72 bg-zinc-700/20 blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 text-white text-[10px] tracking-widest font-extrabold uppercase font-sans">
            <IoSparklesOutline className="w-3.5 h-3.5 text-white" />
            AI-Driven Spot Valuer
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif">
            Turn Your Vehicle Into <br className="hidden sm:inline" />
            Liquid Capital{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-500">
              In 2 Minutes
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl font-light leading-relaxed">
            Specify license registration parameters or vehicle mileage. Our
            database crawls historic auction allocations in real-time to compute
            the highest guaranteed buyout appraisal.
          </p>
        </div>
      </section>

      {/* 2. Main Valuation Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Form (Left) */}
        <div className="lg:col-span-7 py-8 space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-surface-low">
            <IoCalculatorOutline className="w-5 h-5 text-primary" />
            <div>
              <h2 className="text-lg font-black text-on-surface font-sans">
                Digital Valuation Intake
              </h2>
              <p className="text-xs text-on-surface-variant font-light">
                Input your current registration coordinates.
              </p>
            </div>
            {calculationState === "calculated" && (
              <button
                onClick={resetValuation}
                className="ml-auto text-xs text-primary font-bold hover:underline flex items-center gap-1 font-sans"
              >
                <IoRefreshOutline className="w-3.5 h-3.5" /> Start Over
              </button>
            )}
          </div>

          {calculationState === "idle" && (
            <form onSubmit={handleCalculateOffer} className="space-y-6">
              {valuationError && (
                <p className="text-xs text-red-600 font-medium py-2">
                  {valuationError}
                </p>
              )}

              {/* Plate lookup */}
              <div className="py-4 border-b border-surface-highest space-y-3">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider block">
                  Option A: Quick Lookup of State Records
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder="e.g. ABC-1234"
                      value={plate}
                      onChange={(e) => setPlate(e.target.value.toUpperCase())}
                      className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs outline-none text-on-surface font-bold uppercase placeholder:font-sans focus:border-black font-sans"
                    />
                  </div>
                  <select
                    value={carState}
                    onChange={(e) => setCarState(e.target.value)}
                    className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs text-on-surface font-bold outline-none focus:border-black"
                  >
                    <option value="MI">MI (Michigan)</option>
                    <option value="CA">CA (California)</option>
                    <option value="TX">TX (Texas)</option>
                    <option value="NY">NY (New York)</option>
                    <option value="DE">DE (Delaware)</option>
                    <option value="FL">FL (Florida)</option>
                  </select>
                </div>
              </div>

              {/* Vehicle params */}
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider block">
                  Option B: Vehicle Parameter Intake
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-on-surface-variant font-semibold">
                      Brand Make
                    </label>
                    <select
                      value={carMake}
                      onChange={(e) => setCarMake(e.target.value)}
                      className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs text-on-surface font-medium outline-none focus:border-black"
                    >
                      <option value="Audi">Audi</option>
                      <option value="Tesla">Tesla</option>
                      <option value="BMW">BMW</option>
                      <option value="Mercedes">Mercedes-Benz</option>
                      <option value="Toyota">Toyota</option>
                      <option value="Ford">Ford</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-on-surface-variant font-semibold">
                      Model Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Model 3, RS e-tron"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs text-on-surface outline-none focus:border-black"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-on-surface-variant font-semibold">
                      Manufacture Year
                    </label>
                    <select
                      value={carYear}
                      onChange={(e) => setCarYear(Number(e.target.value))}
                      className="w-full bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs text-on-surface font-medium outline-none focus:border-black"
                    >
                      {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2015].map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Mileage slider */}
                <div className="space-y-2 py-4 border-b border-surface-highest">
                  <div className="flex justify-between items-center text-xs text-on-surface-variant">
                    <label className="font-semibold uppercase tracking-wider text-[10px]">Current Mileage</label>
                    <span className="font-bold text-black text-xs font-sans">{mileage.toLocaleString()} mi</span>
                  </div>
                  <input type="range" min="1000" max="150000" step="2000" value={mileage} onChange={(e) => setMileage(Number(e.target.value))} className="w-full accent-primary h-1.5 bg-surface-highest appearance-none cursor-pointer" />
                  <div className="flex justify-between text-[10px] text-zinc-400 font-sans"><span>1,000 MI</span><span>75,000 MI</span><span>150,000 MI</span></div>
                </div>

                {/* Condition cards */}
                <div className="space-y-2">
                  <label className="text-[11px] text-on-surface-variant font-bold uppercase tracking-wider block">Operator Appraisal Condition</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(["Excellent", "Great", "Good", "Fair"] as const).map((cond) => {
                      const active = condition === cond;
                      const condDesc = { Excellent: "No wear. Flawless.", Great: "Minor chips, clean.", Good: "Average wear.", Fair: "Dents/mechanical" };
                      return (
                        <button type="button" key={cond} onClick={() => setCondition(cond)} className={`py-3 px-3 text-left border flex flex-col justify-between h-20 transition-all ${active ? "border-black" : "border-surface-highest hover:border-black"}`}>
                          <span className={`text-xs font-extrabold ${active ? "text-primary" : "text-on-surface"}`}>{cond}</span>
                          <span className="text-[9px] text-[#4A6278] leading-tight block">{condDesc[cond]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-black hover:bg-zinc-800 text-white py-4 font-bold text-sm tracking-wide uppercase transition-all">
                Appraise My Vehicle & Compute Guaranteed Cash Offer
              </button>
            </form>
          )}

          {/* Loading */}
          {calculationState === "loading" && (
            <div className="p-16 text-center space-y-4 animate-pulse">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent animate-spin mx-auto" />
              <h3 className="text-sm font-bold text-on-surface font-sans">Appraising Vehicle Against Live Auction Records...</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">Processing parameters for your {carYear} {carMake} {carModel} across wholesale registries.</p>
            </div>
          )}

          {/* Calculated Result */}
          {calculationState === "calculated" && valuationResult && (
            <div className="space-y-6 animate-in zoom-in-95 duration-200">
              <div className="py-6 border-b border-emerald-200 text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 text-emerald-800 text-[10px] tracking-widest font-extrabold uppercase font-sans">
                  <IoCheckmarkCircleOutline className="w-3.5 h-3.5" /> Guaranteed Offer Rendered
                </div>
                <h3 className="text-xs text-[#4A6278] font-bold uppercase tracking-wider font-sans">Guaranteed Instant AutoEngine Payoff</h3>
                <div className="text-4xl sm:text-5xl font-black text-emerald-800 flex justify-center items-center font-serif">
                  <span>${valuationResult.finalValue.toLocaleString()}</span>
                </div>
                <p className="text-xs text-emerald-950 font-light max-w-md mx-auto leading-relaxed">
                  Excellent news. Your buyout is locked. AutoEngine guarantees this payout upon physical inspection validation.
                </p>
              </div>

              {/* Inspection Booker */}
              <div className="py-6 border-b border-surface-highest space-y-4">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 bg-orange-50 text-orange-600 flex items-center justify-center"><IoBusinessOutline className="w-5 h-5 animate-pulse" /></div>
                  <div>
                    <h4 className="text-sm font-extrabold text-on-surface">Lock Valuation & Coordinate Inspection Handover</h4>
                    <p className="text-xs text-[#4A6278] font-light">Schedule a free at-home inspector. If vehicle condition matches, cash is wired in 2 hours.</p>
                  </div>
                </div>

                {inspectionBooked ? (
                  <div className="py-2 text-emerald-700 flex items-center gap-3 text-xs font-semibold animate-in slide-in-from-bottom duration-150">
                    <IoCheckmarkCircleOutline className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div>
                      <span>Inspector Assigned Successfully!</span>
                      <p className="text-[10px] font-medium text-emerald-800/80 mt-0.5 font-sans">Our dispatcher will telephone you at {inspectionPhone} within 4 hours.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookInspection} className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input type="tel" required placeholder="Operator Telephone (e.g. 555-019-2831)" value={inspectionPhone} onChange={(e) => setInspectionPhone(e.target.value)} className="bg-transparent border-b border-surface-highest pb-2 pt-1 text-xs flex-1 outline-none focus:border-black font-sans" />
                      <button type="submit" className="bg-black hover:bg-zinc-800 text-white px-5 py-2.5 font-bold text-xs shrink-0 transition-colors">Accept Buyout Payoff & Book Inspector</button>
                    </div>
                    <p className="text-[10px] text-zinc-400 font-sans">No obligation to sell. Offer active for 7 calendar days.</p>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar (Right) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Gauge Widget */}
          <div className="border border-zinc-200 p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1 font-sans">
              <IoSpeedometerOutline className="w-4 h-4 text-emerald-500" /> Real-time Index Activity
            </h3>
            <div className="relative flex justify-center py-4">
              <svg className="w-40 h-24" viewBox="0 0 100 50">
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#333" strokeWidth="8" strokeLinecap="round" />
                <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="url(#arc-grad)" strokeWidth="8" strokeLinecap="round" strokeDasharray="125" strokeDashoffset={calculationState === "calculated" ? "30" : "90"} className="transition-all duration-1000 ease-out" />
                <defs><linearGradient id="arc-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ef4444" /><stop offset="50%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#10b981" /></linearGradient></defs>
              </svg>
              <div className="absolute bottom-2 text-center">
                <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-sans">Liquidity Gauge</span>
                <span className="text-sm font-extrabold block text-emerald-400 font-sans">{calculationState === "calculated" ? "OPTIMAL" : "MONITORING"}</span>
              </div>
            </div>
            <div className="bg-zinc-900 p-4 border border-zinc-800 space-y-2 text-xs">
              <span className="text-[9px] uppercase tracking-wider text-[#4A6278] block font-sans">WHOLESALE DATABASE STATUS</span>
              <div className="flex justify-between items-center text-[10px] text-zinc-300"><span>Manheim Wholesales:</span><span className="text-emerald-400 font-sans">Sync Online</span></div>
              <div className="flex justify-between items-center text-[10px] text-zinc-300"><span>Kelley BlueBook:</span><span className="text-emerald-400 font-sans">Api Hooked</span></div>
              <div className="flex justify-between items-center text-[10px] text-zinc-300"><span>Detroit Wholesales index:</span><span className="text-zinc-400 font-sans">22s Delay</span></div>
            </div>
          </div>

          {/* Steps checklist */}
          <div className="border-b border-surface-highest py-6 space-y-4">
            <h3 className="text-sm font-bold text-on-surface font-sans">The Handover Lifecycle</h3>
            <ul className="space-y-4">
              <li className="flex gap-3"><span className="w-6 h-6 bg-blue-50 text-primary flex items-center justify-center font-bold text-xs shrink-0 font-sans">1</span><div><h4 className="text-xs font-bold text-on-surface">Request Valuation Estimator</h4><p className="text-[10px] text-[#4A6278] leading-normal font-light">Input plate records or vehicle metadata indices securely.</p></div></li>
              <li className="flex gap-3"><span className="w-6 h-6 bg-blue-50 text-primary flex items-center justify-center font-bold text-xs shrink-0 font-sans">2</span><div><h4 className="text-xs font-bold text-on-surface">Review & Accept Buyout</h4><p className="text-[10px] text-[#4A6278] leading-normal font-light">Locks guaranteed purchase funds inside escrow registries.</p></div></li>
              <li className="flex gap-3"><span className="w-6 h-6 bg-blue-50 text-primary flex items-center justify-center font-bold text-xs shrink-0 font-sans">3</span><div><h4 className="text-xs font-bold text-on-surface">DRIVEWAY HANDOVERPAY</h4><p className="text-[10px] text-[#4A6278] leading-normal font-light">Inspector validates parameters, signs assignment title deed and initiates client bank transfer on-the-spot.</p></div></li>
            </ul>
          </div>

          {/* Success Stories */}
          <div className="py-6 border-b border-surface-highest space-y-4">
            <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider font-sans">Recent Seller Encounters</h4>
            <div className="space-y-4">
              {SUCCESS_STORIES.slice(0, 2).map((story, i) => (
                <div key={i} className="py-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-on-surface">{story.author} <span className="text-[10px] text-zinc-400 font-light font-sans">• {story.role}</span></span>
                    <div className="flex text-amber-500 text-xs font-sans">{Array.from({ length: 5 }).map((_, starIdx) => (<IoStar key={starIdx} className="w-3 h-3 fill-amber-500 text-amber-500" />))}</div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed italic">&quot;{story.text}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
