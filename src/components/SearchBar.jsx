import React, { useRef } from "react";

export default function SearchBar({ value, onChange, onClear }) {
  const inputRef = useRef(null);

  function handleClear() {
    onClear();
    inputRef.current?.focus();
  }

  return (
    <div className="search-box">
      <label className="label" htmlFor="search">
        Search
      </label>
      <input
        ref={inputRef}
        id="search"
        className="input"
        placeholder="Search coffee..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="btn" type="button" onClick={handleClear}>
        Clear
      </button>
    </div>
  );
}