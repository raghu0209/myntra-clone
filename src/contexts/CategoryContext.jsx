import { createContext } from "react";
import { categoriesData } from "../data/productsData";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  return (
    <CategoryContext.Provider value={categoriesData}>
      {children}
    </CategoryContext.Provider>
  );
};
