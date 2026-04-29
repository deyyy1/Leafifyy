import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const isSameItem = (i, action) =>
  i.id === action.item.id && i.selectedSize === action.item.selectedSize;

const cartReducer = (state, action) => {
  switch (action.type) {
    
    case "REMOVE":
      return state.filter((i) => !(i.id === action.id && i.selectedSize === action.selectedSize));

    case "UPDATE_QTY":
      return state.map((i) => i.id === action.id && i.selectedSize === action.selectedSize ? { ...i, qty: action.qty } : i);

    case "CLEAR":
      return [];

    case "CHANGE_SIZE": {
      return state.map((i) =>
        i.id === action.id && i.selectedSize === action.oldSize
          ? { ...i, selectedSize: action.newSize }
          : i
      );
    }

    case "ADD": {
      const getStep = (item) => item.category === "With handle" ? 10 : 50;
      const getDefault = (item) => item.qty || (item.category === "With handle" ? 10 : 50);

      const existing = state.find((i) => i.id === action.item.id && i.selectedSize === action.item.selectedSize);
      if (existing) return state.map((i) =>
        i.id === action.item.id && i.selectedSize === action.item.selectedSize
          ? { ...i, qty: i.qty + getStep(i) }
          : i
      );
      return [...state, { ...action.item, qty: getDefault(action.item) }];
    }

    default:
      return state;
  }
};

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);