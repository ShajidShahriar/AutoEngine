"use client";

import React, { useState } from "react";
import {
  IoBusinessOutline,
  IoPeopleOutline,
  IoLocationOutline,
  IoSparklesOutline,
  IoHomeOutline,
  IoCompassOutline,
} from "react-icons/io5";
import { TEAM_MEMBERS, OFFICE_LOCATIONS } from "@/data/seed";


export function AboutView() {
  const [activeOffice, setActiveOffice] = useState<string>("Detroit, USA");

  const officeStats: Record<string, { engineers: string; assets: string; focus: string }> = {
    "Detroit, USA": {
      engineers: "450+ Personnel",
      assets: "12 Active Dyno Test bays",
      focus: "High-voltage Powertrain grid access & Assembly coordination",
    },
    "Munich, Germany": {
      engineers: "120+ Personnel",
      assets: "Wind-tunnel collaboration labs",
      focus: "Aero mechanics & carbon fiber structural composites design",
    },
    "Tokyo, Japan": {
      engineers: "80+ AI Specialists",
      assets: "Solid-State Electrolyte testing lab",
      focus: "Autonomous neural pilot modeling & active chassis software",
    },
  };

  const currentStats = officeStats[activeOffice] || officeStats["Detroit, USA"];

  return (
    <div id="about-us-container" className="space-y-16 pb-24 animate-in fade-in duration-300">
      {/* 1. Hero */}
      <section className="w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] overflow-hidden bg-black text-white p-8 sm:p-14" id="about-hero-section">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
        <div className="relative max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#4A6278] font-bold font-sans"><IoCompassOutline className="w-3.5 h-3.5 text-blue-300" /> Our Corporate Manifesto</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif">Engineering Trust in <br className="hidden sm:inline" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-white">Automotive Commerce</span></h1>
          <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl font-light leading-relaxed">AutoEngine was formed to dismantle the opaque legacy frameworks of physical automobile brokerages. We deploy real-time telemetry validations, digital escrow protocols, and automated transport pipelines.</p>
        </div>
      </section>

      {/* 2. Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6" id="about-pillars">
        <div><h2 className="text-xl font-black text-on-surface tracking-tight font-serif">Core Foundation Values</h2><p className="text-xs text-on-surface-variant font-light">We hold ourselves to a standard of digital rigor that reinforces customer trust across every digital transaction.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="py-6 space-y-3 transition-all"><div className="w-10 h-10 bg-white border border-surface-highest text-primary flex items-center justify-center"><IoSparklesOutline className="w-5 h-5 text-black" /></div><h3 className="text-sm font-extrabold text-on-surface font-sans">Radical Transparency</h3><p className="text-xs text-on-surface-variant leading-relaxed font-light">We compile independent technician diagnostic reports, historic registry checks, and real-time telemetry indices. Nothing is tucked away or repackaged.</p></div>
          <div className="py-6 space-y-3 transition-all"><div className="w-10 h-10 bg-white border border-surface-highest text-[#1a5b9e] flex items-center justify-center"><IoBusinessOutline className="w-5 h-5 text-black" /></div><h3 className="text-sm font-extrabold text-on-surface font-sans">Data-Driven Pricing</h3><p className="text-xs text-on-surface-variant leading-relaxed font-light">AutoEngine rejects standard dealership pricing margin fluffing. Our valuations are calculated through continuous index mapping of international auction blocks.</p></div>
          <div className="py-6 space-y-3 transition-all"><div className="w-10 h-10 bg-white border border-surface-highest text-emerald-600 flex items-center justify-center"><IoPeopleOutline className="w-5 h-5 text-black" /></div><h3 className="text-sm font-extrabold text-on-surface font-sans">Client Sovereignty</h3><p className="text-xs text-on-surface-variant leading-relaxed font-light">We craft automated single-page interfaces, transparent $1,000 escrows, and 7-day money-back window retrieval protocols so you remain in absolute operational command.</p></div>
        </div>
      </section>



      {/* 3. Regional Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6" id="interactive-offices-map">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div><h2 className="text-xl font-black text-on-surface tracking-tight font-serif">Our Continental Footprint</h2><p className="text-xs text-on-surface-variant font-light">Select one of our authorized locations to audit local operational capabilities and bay assets.</p></div>
          <div className="flex flex-wrap gap-6 w-full pb-2">
            {OFFICE_LOCATIONS.map((loc) => {
              const active = activeOffice === loc.city;
              return (
                <button key={loc.city} onClick={() => setActiveOffice(loc.city)} className={`pb-2 text-xs font-semibold flex items-center gap-1.5 transition-colors border-b-2 ${active ? "border-black text-black" : "border-transparent text-on-surface-variant hover:text-black"}`}>
                  <IoLocationOutline className="w-3.5 h-3.5" /><span>{loc.city.split(",")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="py-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-2">
            <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400 font-sans">SELECTED HUB LOCATION</span>
            <h3 className="text-lg font-black text-black flex items-center gap-2 font-sans"><IoHomeOutline className="w-5 h-5 text-black" />{activeOffice}</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">Curating local fleet specifications, overseeing compliance registers, and managing physical delivery coordinates for local regional driveways.</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="py-4"><span className="text-[10px] uppercase text-[#4A6278] block tracking-wide font-sans">ACTIVE FORCE CAPACITY</span><span className="text-sm font-bold text-on-surface font-sans">{currentStats.engineers}</span></div>
            <div className="py-4"><span className="text-[10px] uppercase text-[#4A6278] block tracking-wide font-sans">BAY INFRASTRUCTURE</span><span className="text-sm font-bold text-on-surface font-sans">{currentStats.assets}</span></div>
            <div className="py-4 sm:col-span-2"><span className="text-[10px] uppercase text-[#4A6278] block tracking-wide font-sans">ENGINEERING RESPONSIBILITY FOCUS</span><span className="text-xs font-semibold text-on-surface leading-snug font-sans">{currentStats.focus}</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}
