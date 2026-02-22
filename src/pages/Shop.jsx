import React, { useMemo } from "react";
import { useStore } from "../hooks/useStore";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { products, searchTerm, setSearchTerm } = useStore();

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [products, searchTerm]);

  return (
    <section className="page shop-layout">
      <aside className="sidebar">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onClear={() => setSearchTerm("")}
        />
      </aside>

      <div className="content">
        <h2 className="page-title">Shop</h2>
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {filtered.length === 0 && (
            <p className="muted">No products match your search.</p>
          )}
        </div>
      </div>
    </section>
  );
}