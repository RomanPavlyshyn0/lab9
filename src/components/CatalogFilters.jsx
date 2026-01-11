import React from "react";
import { useProducts } from "../context/ProductsContext";

export const CatalogFilters = () => {
  const {
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    sort,
    setSort,
    clearFilters
  } = useProducts();

  return (
    <div className="catalog-filters">
      <input
        type="number"
        className="catalog-filters__input"
        placeholder="Min price"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />
      <input
        type="number"
        className="catalog-filters__input"
        placeholder="Max price"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />

      <select
        className="catalog-filters__select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort: default</option>
        <option value="price_asc">Price: low → high</option>
        <option value="price_desc">Price: high → low</option>
        <option value="name_asc">Name: A → Z</option>
        <option value="name_desc">Name: Z → A</option>
      </select>

      <button type="button" className="btn btn--ghost" onClick={clearFilters}>
        Reset filters
      </button>
    </div>
  );
};
