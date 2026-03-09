"use client";
import { RoomImage } from "@/types/hotel";
import React, { createContext, useContext, useState, useCallback } from "react";

interface RoomInCart {
  id: string;
  title: string;
  pricePerNight: number;
  quantity: number;
  room_images: RoomImage[];
  adults: number;
  children: number;
  beds: number;
}

export interface BookingInfo {
  hotelId: number | null;
  hotelName: string | null;
  hotelLogo: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  checkInTime: number | null;
  checkOutTime: number | null;
  nights: number | null;
  total_price: number | null;
}

export interface CartContextType {
  items: RoomInCart[];
  addRoom: (room: Omit<RoomInCart, "quantity">) => void;
  removeRoom: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  // Booking info
  hotelId: number | null;
  hotelName: string | null;
  hotelLogo: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  checkInTime: number | null;
  checkOutTime: number | null;
  nights: number;
  setBookingInfo: (info: BookingInfo) => void;
}

// Helper function to calculate nights between two dates
function calculateNights(
  checkIn: string | null,
  checkOut: string | null,
): number {
  if (!checkIn || !checkOut) return 1; // Default to 1 night
  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);
  const diffTime = endDate.getTime() - startDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RoomInCart[]>([]);
  const [bookingInfo, setBookingInfoState] = useState<BookingInfo>({
    hotelId: null,
    hotelName: null,
    hotelLogo: null,
    checkInDate: null,
    checkOutDate: null,
    checkInTime: null,
    checkOutTime: null,
    nights: null,
    total_price: null,
  });

  const addRoom = useCallback((room: Omit<RoomInCart, "quantity">) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === room.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === room.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prevItems, { ...room, quantity: 1 }];
    });
  }, []);

  const removeRoom = useCallback((id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        removeRoom(id);
        return;
      }
      setItems((prevItems) =>
        prevItems.map((item) =>
          item.id === id ? { ...item, quantity } : item,
        ),
      );
    },
    [removeRoom],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setBookingInfoState({
      hotelId: null,
      hotelName: null,
      hotelLogo: null,
      checkInDate: null,
      checkOutDate: null,
      checkInTime: null,
      checkOutTime: null,
      nights: null,
      total_price: null,
    });
  }, []);

  const setBookingInfo = useCallback((info: BookingInfo) => {
    setBookingInfoState(info);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const nights = calculateNights(
    bookingInfo.checkInDate,
    bookingInfo.checkOutDate,
  );
  const totalPrice = items.reduce(
    (sum, item) =>
      sum + item.pricePerNight * item.quantity * Math.max(1, nights),
    0,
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
        hotelId: bookingInfo.hotelId,
        hotelName: bookingInfo.hotelName,
        hotelLogo: bookingInfo.hotelLogo,
        checkInDate: bookingInfo.checkInDate,
        checkOutDate: bookingInfo.checkOutDate,
        checkInTime: bookingInfo.checkInTime,
        checkOutTime: bookingInfo.checkOutTime,
        nights,
        setBookingInfo,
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
