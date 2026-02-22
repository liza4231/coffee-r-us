import React, { createContext, useEffect, useMemo, useState } from "react";

export const StoreContext = createContext(null);

const BASE_URL = "http://localhost:6001";

export function StoreProvider({ children }) {
  const [storeInfo, setStoreInfo] = useState(null);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // GET store info + products
  useEffect(() => {
    fetch(`${BASE_URL}/store_info`)
      .then((r) => r.json())
      .then((data) => setStoreInfo(data?.[0] ?? null))
      .catch(() => setStoreInfo(null));

    fetch(`${BASE_URL}/coffee`)
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]));
  }, []);

  // POST add product
  function addProduct(newProduct) {
    return fetch(`${BASE_URL}/coffee`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((r) => r.json())
      .then((created) => {
        setProducts((prev) => [...prev, created]);
        return created;
      });
  }

  // PATCH edit price
  function updateProductPrice(productId, newPrice) {
    return fetch(`${BASE_URL}/coffee/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: newPrice }),
    })
      .then((r) => r.json())
      .then((updated) => {
        setProducts((prev) =>
          prev.map((p) => (p.id === productId ? updated : p))
        );
        return updated;
      });
  }

  const value = useMemo(
    () => ({
      storeInfo,
      products,
      searchTerm,
      setSearchTerm,
      addProduct,
      updateProductPrice,
    }),
    [storeInfo, products, searchTerm]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}