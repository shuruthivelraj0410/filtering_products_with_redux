import { configureStore } from "@reduxjs/toolkit";
import filterReducer from './reducer.js'

const filterStore = configureStore({
    reducer : {
        filter :filterReducer
    }
})

export default filterStore