"use client";

import { useMemo, useState } from "react";

type PerspectiveKey = "networking" | "harbor" | "beverage";

const PERSPECTIVES: Record<PerspectiveKey, { title: string; description: string; details: string[] }> = {
  networking: {
    title: "Networking Port",
    description:
      "A networking port is a virtual endpoint that lets software send and receive data through a device's IP address.",
    details: [
      "Each port is identified by a number from 0 to 65535, with 0-1023 reserved for well-known services like HTTP (80) and HTTPS (443).",
      "Ports keep simultaneous network conversations organized so multiple apps can share a single IP address.",
      "Firewalls, routers, and load balancers route traffic based on port numbers to enforce security policies or balance demand."
    ]
  },
  harbor: {
    title: "Harbor Port",
    description:
      "A harbor port is a maritime facility where ships dock to load and unload cargo and passengers.",
    details: [
      "Ports host both physical infrastructure (docks, cranes, storage yards) and logistical services (customs, inspections).",
      "Their location, water depth, and connectivity to rail or trucking corridors drive regional trade efficiency.",
      "Modern ports use digital systems to track containers, optimize berths, and reduce turnaround time."
    ]
  },
  beverage: {
    title: "Port Wine",
    description:
      "Port is a fortified dessert wine from Portugal's Douro Valley, known for its sweetness and rich flavors.",
    details: [
      "During fermentation, grape spirit (aguardente) is added to retain natural sugars and boost alcohol content.",
      "Styles include ruby, tawny, vintage, and late bottled vintage, each offering distinct aging profiles.",
      "Port pairs well with bold cheeses, chocolate desserts, and nuts thanks to its intense flavor."
    ]
  }
};

const perspectiveOrder: PerspectiveKey[] = ["networking", "harbor", "beverage"];

export default function Page() {
  const [activePerspective, setActivePerspective] = useState<PerspectiveKey>("networking");

  const perspectiveData = useMemo(() => PERSPECTIVES[activePerspective], [activePerspective]);

  return (
    <main className="page">
      <header className="hero">
        <h1>What Is a Port?</h1>
        <p>
          Ports connect worlds&mdash;digital, global trade, and culinary. Choose a perspective to discover how the term
          changes meaning.
        </p>
      </header>

      <section className="perspective-selector" aria-label="Port perspectives">
        {perspectiveOrder.map((perspective) => (
          <button
            key={perspective}
            type="button"
            className={perspective === activePerspective ? "btn active" : "btn"}
            onClick={() => setActivePerspective(perspective)}
          >
            {PERSPECTIVES[perspective].title}
          </button>
        ))}
      </section>

      <article className="card">
        <h2>{perspectiveData.title}</h2>
        <p className="lead">{perspectiveData.description}</p>
        <ul>
          {perspectiveData.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      </article>

      <footer className="footer">
        <p>
          Tip: Context clues matter. When you hear the word <strong>port</strong>, look for signals about technology,
          logistics, or wine to understand which meaning applies.
        </p>
      </footer>
    </main>
  );
}
