import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    items: []
}
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            state.items.push(action.payload)
        },
        setCart: (state, action) => {
            state.items = action.payload
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload)
        },
        clearCart:(state)=>{
            state.items=[]
        },
        updateQuantity:(state,action)=>{
            const {id,quantity}=action.payload
            const item=state.items.find(item=>item.id===id)
            if (item) item.quantity=quantity
        }


    }
})

export const { addToCart, removeFromCart, setCart,clearCart,updateQuantity } = cartSlice.actions
export default cartSlice.reducer