import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCategory: "",
  number:0
  
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    selectCategory: (state, action) => {
      state.selectedCategory = action.payload;
      
    },

    addNum:(state)=>{
      state.number+=1
    }
  },
});

export const { selectCategory ,addNum } = categorySlice.actions;

export default categorySlice.reducer;