import React from "react";

export default function ProductCard({ product }) {
  return (
    <article className="product-card" data-testid="product-card">
      <h3 className="product-name">{product.name}</h3>
      <p className="product-text">{product.description}</p>
      <p className="product-text">
        <strong>Origin:</strong> {product.origin}
      </p>
      <p className="product-price">${Number(product.price).toFixed(2)}</p>
    </article>
  );
}