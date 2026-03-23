import React, { createContext, useState } from "react";
import Toast from "react-native-toast-message";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        Toast.show({
          type: "success",
          text1: "Carrito actualizado",
          text2: `Se aumentó la cantidad de ${product.name}`,
          position: "bottom",
        });
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      Toast.show({
        type: "success",
        text1: "Producto agregado",
        text2: `${product.name} fue agregado al carrito`,
        position: "bottom",
      });
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const product = prev.find((p) => p.id === id);
      if (product) {
        Toast.show({
          type: "error",
          text1: "Producto eliminado",
          text2: `${product.name} fue eliminado del carrito`,
          position: "bottom",
        });
      }
      return prev.filter((p) => p.id !== id);
    });
  };

  const clearCart = () => {
    setCart([]);
    Toast.show({
      type: "info",
      text1: "Carrito vacío",
      text2: "Se eliminaron todos los productos",
      position: "bottom",
    });
  };

  const increaseQuantity = (id: number) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};