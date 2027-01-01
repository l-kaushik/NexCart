import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

// 1. Fetch user's cart
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/cart/${userId}`);
      return response.data; // Expected: { items: [...], totalAmount: 0 }
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch cart');
    }
  }
);

// 2. Add or update an item in the cart
export const addItemToCart = createAsyncThunk(
  'cart/addItem',
  async ({ userId, productId, quantity }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`/api/cart/${userId}/add`, {
        productId,
        quantity,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to add item');
    }
  }
);

// // 3. Clear the entire cart
// export const clearCart = createAsyncThunk(
//   'cart/clearCart',
//   async (userId, { rejectWithValue }) => {
//     try {
//       await axios.delete(`/api/cart/${userId}`);
//       return;
//     } catch (error) {
//       return rejectWithValue(error.response?.data || 'Failed to clear cart');
//     }
//   }
// );


const initialState = {
    cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
};

const updateLocalStorage = (state) => {
    localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existItem = state.cartItems.find(
                (x) => x._id === item._id
            );

            if (existItem) {
                existItem.quantity += item.quantity || 1;
            } else {
                state.cartItems.push({
                ...item,
                quantity: item.quantity || 1,
                });
            }
            updateLocalStorage(state);
        },
        updateCartQuantity: (state, action) => {
            const { id, change } = action.payload;
            const item = state.cartItems.find(
                (item) => item._id === id
            );

            if (item) {
                item.quantity = Math.max(
                1,
                item.quantity + change
                );
            }
            updateLocalStorage(state);
        },
        removeFromCart: (state, action) => {
            const itemId = action.payload;
            state.cartItems = state.cartItems.filter((x) => x._id !== itemId);
            updateLocalStorage(state);
        },
        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cartItems');
        },
    },
});

export const { addToCart, updateCartQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;