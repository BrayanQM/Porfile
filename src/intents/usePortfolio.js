import { useReducer } from "react";
import { initialPortfolioState, portfolioReducer } from "../model/portfolioModel.js";

export function usePortfolio() {
  const [state, dispatch] = useReducer(portfolioReducer, initialPortfolioState);

  return {
    state,
    selectFilter: (filter) => dispatch({ type: "filter/selected", filter }),
    toggleMenu: () => dispatch({ type: "menu/toggled" }),
    closeMenu: () => dispatch({ type: "menu/closed" }),
  };
}
