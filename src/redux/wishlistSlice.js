import { createSlice } from "@reduxjs/toolkit"

const initialState={
    items:[]
}

const wishlistSlice=createSlice({
    name:'wishlist',
    initialState,
    reducers:{
        addToWishlist:(state,action)=>{
            state.items.push(action.payload)
        },
        setWishlist:(state,action)=>{
            state.items=action.payload
        },
        removeFromWishlist:(state,action)=>{
            state.items=state.items.filter((item)=>item.product_id!==action.payload)
        }
    }
})
export const {addToWishlist,removeFromWishlist,setWishlist}=wishlistSlice.actions;
export default wishlistSlice.reducer;