import { configureStore } from "@reduxjs/toolkit";
import restaurantData from "./restaurantSlice";

const store = configureStore({
    reducer: {
          // name
         restaurantStore : restaurantData
    }
})
export default store;

