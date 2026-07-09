import { create } from "zustand";

export const useCartStore = create((set) => ({

  cart: [],

    addToCart : (product) => { 
      set((state) => {
        const exists = state.cart.find((item) => item?.id === product?.id)
        if (exists) {
          return {
            cart: state.cart.map((item) =>
              item?.id === product?.id
                ? {
                    ...item,
                    quantity: item.quantity + 1
                  }
                : item,
            ),
          };
        } 
          return {
            cart: [...state.cart, { ...product, quantity: 1 }],

          };
        }
      );
    },

    increaseQuantity : (id)=>{
    set((state)=>({
      cart: state.cart.map((item)=>
        item.id === id ? 
        {...item, quantity: item.quantity+1}
        : item
      )
    }))
    },

    decreaseQuantity: (id) =>
       set((state) => {

  const item = state.cart.find((i) => i.id === id);

  if (item && item.quantity > 1) {
    return {
      cart: state.cart.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      ),
    };
  } else {
    return { cart: state.cart.filter((i) => i.id !== id) };
  }
}),

    removeItem : (id)=>{
      set((state)=>({
        cart : state.cart.filter(
          (item)=>
            item.id !== id
        ),
      }));
    },

    removeCart : ()=>{
      set((state)=> state.cart=[])
    }


}))

