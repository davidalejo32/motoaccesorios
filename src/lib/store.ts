"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CarritoItem {
  productoId: number;
  nombre: string;
  slug: string;
  precio: number;
  imagen_principal?: string | null;
  cantidad: number;
  varianteId?: number | null;
  varianteNombre?: string;
  stock: number;
}

interface CarritoState {
  items: CarritoItem[];
  addItem: (item: Omit<CarritoItem, "cantidad">) => void;
  removeItem: (productoId: number, varianteId?: number | null) => void;
  updateQuantity: (
    productoId: number,
    cantidad: number,
    varianteId?: number | null
  ) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCarritoStore = create<CarritoState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productoId === item.productoId &&
              i.varianteId === item.varianteId
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productoId === item.productoId &&
                i.varianteId === item.varianteId
                  ? { ...i, cantidad: i.cantidad + 1 }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, cantidad: 1 }] };
        });
      },

      removeItem: (productoId, varianteId) => {
        set((state) => ({
          items: state.items.filter(
            (i) =>
              !(
                i.productoId === productoId && i.varianteId === varianteId
              )
          ),
        }));
      },

      updateQuantity: (productoId, cantidad, varianteId) => {
        if (cantidad <= 0) {
          get().removeItem(productoId, varianteId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productoId === productoId && i.varianteId === varianteId
              ? { ...i, cantidad }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.precio * item.cantidad,
          0
        );
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.cantidad, 0);
      },
    }),
    {
      name: "carrito-motoaccesorios",
    }
  )
);
