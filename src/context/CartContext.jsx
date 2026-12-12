import { createContext, useState, useEffect } from "react";

import foodData from "../data/foods";

// Create a shared context for cart, order, and custom menu data.
export const CartContext = createContext();

export function CartProvider({ children }) {

    // Restore the cart from browser storage or start with an empty cart.
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Restore saved orders from browser storage.
    const [orders, setOrders] = useState(() => {
        const saveOrders = localStorage.getItem("orders");

        return saveOrders ? JSON.parse(saveOrders) : [];
    });

    // Restore administrator-created menu items from browser storage.
  const [menuFoods, setMenuFoods] = useState(() => {
  const savedFoods = localStorage.getItem("menuFoods");

  if (!savedFoods) {
    return foodData.map((food) => ({
  ...food,
  isAvailable: food.isAvailable ?? true
}));
  }

  const saved = JSON.parse(savedFoods);

  const permanentFoods = foodData.map((food) => {
  const savedFood = saved.find(
    (item) => String(item.id) === String(food.id)
  );

  return {
  ...food,
  ...savedFood,
  isAvailable: savedFood?.isAvailable ?? food.isAvailable ?? true
};
      
});

  const extraFoods = saved.filter(
    (item) => !foodData.some((food) => food.id === item.id)
  );

  return [...permanentFoods, ...extraFoods];
});

    // Persist order changes whenever the orders state updates.
    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    // Persist custom menu changes whenever the menu state updates.
    useEffect(() => {
        localStorage.setItem("menuFoods", JSON.stringify(menuFoods));
    }, [menuFoods]);

    // Persist cart changes whenever the cart state updates.
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    return (
        // Expose state and state updater functions to every nested component.
        <CartContext.Provider
            value={{
                cart,
                setCart,
                orders,
                setOrders,
                menuFoods,
                setMenuFoods,
            }}>{children}</CartContext.Provider>
    )
}
