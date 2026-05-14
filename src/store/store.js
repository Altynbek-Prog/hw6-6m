import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import axios from 'axios';

export const useCategoryStore = create(
    devtools(
        immer(
            (set) => ({
                categories: [],
                getcategories: () => {
                    axios.get('https://fakestoreapi.com/products/categories')
                        .then((response) => {
                            set((state) => {
                                state.categories = response.data;
                            });
                            console.log('Categories fetched successfully:', response.data);
                        })
                        .catch((error) => {
                            console.error('Error fetching categories:', error);
                        });
                },
            })
        )
    ));

    
    
export const useCartStore = create(
  devtools(
    persist(
      immer((set) => ({
        cart: [],

        addToCart: (product) =>
          set((state) => {
            const idx = state.cart.findIndex(
              (item) => item.id === product.id
            );

            if (idx !== -1) {
              state.cart[idx].quantity++;
            } else {
              state.cart = [
                { ...product, quantity: 1 },
                ...state.cart,
              ];
            }
          }),

        increase: (id) =>
          set((state) => {
            const item = state.cart.find((item) => item.id === id);

            if (item) {
              item.quantity++;
            }
          }),

        decrease: (id) =>
          set((state) => {
            const item = state.cart.find((item) => item.id === id);

            if (item && item.quantity > 1) {
              item.quantity--;
            }
          }),

        deleteItem: (id) =>
          set((state) => {
            state.cart = state.cart.filter(
              (item) => item.id !== id
            );
          }),
      })),
      {
        name: 'cart-storage',
      }
    )
  )
);