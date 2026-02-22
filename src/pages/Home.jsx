import React from "react";
import { useStore } from "../hooks/useStore";

export default function Home() {
  const { storeInfo } = useStore();

  return (
    <section className="page">
      <div className="hero-card">
        <h1 className="hero-title">{storeInfo?.name ?? "Coffee R Us"}</h1>
        <p className="hero-subtitle">
          {storeInfo?.description ?? "The go to store for your coffee needs"}
        </p>
        <p className="hero-meta">Phone: {storeInfo?.phone_number ?? "N/A"}</p>
      </div>
    </section>
  );
}