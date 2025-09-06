const { createSlice } = require("@reduxjs/toolkit");

const filterReducer = createSlice({
    name : 'filter Reducers',
    initialState : {
        text : '',
        products : [],
        filteredProducts : []
    },
    reducers : {
        handleText : (state,action)=>{
            let search = (action.payload || "").toLowerCase()
            let fil_prod =  [...state.products].filter((data)=>data.name.toLowerCase().includes(search.toLowerCase())) 
            state.filteredProducts = [...fil_prod]
        },
        setProducts : (state,action)=>{
            state.products = action.payload;
        },
        setText : (state, action)=>{
            state.text = action.payload
        }
    }
})

export const {
    handleText, 
    setText,
    setProducts
} = filterReducer.actions
export default filterReducer.reducer