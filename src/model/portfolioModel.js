export const initialPortfolioState = {
  activeFilter: "Todos",
  menuOpen: false,
};

export function portfolioReducer(state, intent) {
  switch (intent.type) {
    case "filter/selected":
      return { ...state, activeFilter: intent.filter };
    case "menu/toggled":
      return { ...state, menuOpen: !state.menuOpen };
    case "menu/closed":
      return { ...state, menuOpen: false };
    default:
      return state;
  }
}
