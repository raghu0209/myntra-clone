// ProductsContext.jsx - moved to src/contexts
import React, { createContext, useMemo, useState } from "react";
import { productsData } from "../data/productsData";

// ProductsContext provides the (filtered) array of products to consumers
export const ProductsContext = createContext();

// SearchContext provides the current search term and setter so Navbar can update it
export const SearchContext = createContext();

export const ProductsProvider = ({ children }) => {
  // Keep the original static data as the source of truth
  const [products] = useState(productsData);

  // Search term controlled by Navbar
  const [search, setSearch] = useState("");

  // Compute filtered products whenever products or search changes
  const filtered = useMemo(() => {
    const q = (search || "").trim().toLowerCase();
    if (!q) return products;

    return products.filter((p) => {
      // search in title, slug, description, and category name
      const inTitle = p.title && p.title.toLowerCase().includes(q);
      const inSlug = p.slug && p.slug.toLowerCase().includes(q);
      const inDesc = p.description && p.description.toLowerCase().includes(q);
      const inCategory = p.category && p.category.name && p.category.name.toLowerCase().includes(q);
      return inTitle || inSlug || inDesc || inCategory;
    });
  }, [products, search]);

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      <ProductsContext.Provider value={filtered}>
        {children}
      </ProductsContext.Provider>
    </SearchContext.Provider>
  );
};
