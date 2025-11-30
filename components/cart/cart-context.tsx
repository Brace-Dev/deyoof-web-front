"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

interface RoomInCart {
  id: string;
  title: string;
  pricePerNight: number;
  quantity: number;
  image: string;
  adults: number;
  children: number;
  beds: number;
}

interface CartContextType {
  items: RoomInCart[];
  addRoom: (room: Omit<RoomInCart, "quantity">) => void;
  removeRoom: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RoomInCart[]>([]);

  const addRoom = useCallback((room: Omit<RoomInCart, "quantity">) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === room.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === room.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...room, quantity: 1 }];
    });
  }, []);

  const removeRoom = useCallback((id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeRoom(id);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, [removeRoom]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.pricePerNight * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addRoom,
        removeRoom,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

