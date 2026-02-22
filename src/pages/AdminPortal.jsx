import React, { useId, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";
import { useStore } from "../hooks/useStore";

export default function AdminPortal() {
  const { products, addProduct, updateProductPrice } = useStore();

  const nameId = useId();
  const descId = useId();
  const originId = useId();
  const priceId = useId();

  const [form, setForm] = useState({
    name: "",
    description: "",
    origin: "",
    price: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function resetForm() {
    setForm({ name: "", description: "", origin: "", price: "" });
    setError("");
  }

  const canSubmit = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!form.description.trim()) return false;
    if (!form.origin.trim()) return false;
    const priceNum = Number(form.price);
    return Number.isFinite(priceNum) && priceNum > 0;
  }, [form]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!canSubmit) {
      setError("Please fill out all fields with a valid price.");
      return;
    }

    setSaving(true);
    try {
      const newProduct = {
        id: uuid(),
        name: form.name.trim(),
        description: form.description.trim(),
        origin: form.origin.trim(),
        price: Number(form.price),
      };
      await addProduct(newProduct);
      resetForm(); // ✅ feedback requirement: reset method
    } catch {
      setError("Could not save product. Is json-server running?");
    } finally {
      setSaving(false);
    }
  }

  async function handlePriceSave(productId, newPriceStr) {
    const n = Number(newPriceStr);
    if (!Number.isFinite(n) || n <= 0) return;
    await updateProductPrice(productId, n);
  }

  return (
    <section className="page admin-layout">
      <div className="admin-left">
        <h2 className="page-title">Admin Portal</h2>

        <form className="card form" onSubmit={handleSubmit}>
          <h3>Add a Product</h3>

          <label className="label" htmlFor={nameId}>
            Coffee Name
          </label>
          <input
            id={nameId}
            className="input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Espresso Roast"
          />

          <label className="label" htmlFor={descId}>
            Description
          </label>
          <input
            id={descId}
            className="input"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Smooth + bold"
          />

          <label className="label" htmlFor={originId}>
            Origin
          </label>
          <input
            id={originId}
            className="input"
            name="origin"
            value={form.origin}
            onChange={handleChange}
            placeholder="e.g. Brazil"
          />

          <label className="label" htmlFor={priceId}>
            Price
          </label>
          <input
            id={priceId}
            className="input"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="e.g. 11.50"
          />

          {error && <p className="error">{error}</p>}

          <div className="row">
            <button className="btn primary" disabled={saving} type="submit">
              {saving ? "Saving..." : "Add Product"}
            </button>
            <button className="btn" type="button" onClick={resetForm}>
              Reset
            </button>
          </div>
        </form>
      </div>

      <div className="admin-right">
        <h3 className="page-title">Edit Prices</h3>

        <div className="stack">
          {products.map((p) => (
            <AdminRow key={p.id} product={p} onSave={handlePriceSave} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AdminRow({ product, onSave }) {
  const [priceDraft, setPriceDraft] = useState(String(product.price));

  return (
    <div className="card admin-row">
      <div>
        <strong>{product.name}</strong>
        <div className="muted">{product.origin}</div>
      </div>

      <div className="row">
        <input
          className="input small"
          value={priceDraft}
          onChange={(e) => setPriceDraft(e.target.value)}
          aria-label={`price-${product.id}`}
        />
        <button className="btn" type="button" onClick={() => onSave(product.id, priceDraft)}>
          Save
        </button>
      </div>
    </div>
  );
}