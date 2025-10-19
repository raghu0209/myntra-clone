// CategoryContext.jsx - Updated to use static data
import { createContext } from "react";
import { categoriesData } from "./productsData";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  return (
    <CategoryContext.Provider value={categoriesData}>
      {children}
    </CategoryContext.Provider>
  );
};