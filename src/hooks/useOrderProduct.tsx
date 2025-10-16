import { create } from "zustand";
import { persist } from "zustand/middleware";
export const useOrderProduct = create(
  persist(
    (set) => ({
      carts: [],
      isLoading: false,

      addBasket: async (item) => {
        set((state) => {
          const exists = state.carts.some((el) => el._id === item._id);

          if (exists) {
            alert("Товар уже добавлен");
            return state;
          } else {
            return {
              carts: [
                ...state.carts,
                {
                  ...item,
                  count: 1,
                },
              ],
            };
          }
        });
      },

      deleteCart: async (id) => {
        set((state) => ({
          carts: state.carts.filter((item) => item._id !== id),
        }));
      },

      deleteAll: async () => {
        set({ carts: [] });
      },

      increment: async (id) => {
        set((state) => ({
          carts: state.carts.map((item) =>
            item._id === id ? { ...item, count: item.count + 1 } : item
          ),
        }));
      },

      decrement: async (id) => {
        set((state) => ({
          carts: state.carts.map((item) =>
            item._id === id
              ? { ...item, count: item.count > 1 ? item.count - 1 : item.count }
              : item
          ),
        }));
      },
    }),
    {
      name: "carts",
    }
  )
);

export default useOrderProduct;
