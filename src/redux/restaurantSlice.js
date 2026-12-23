import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// API calls are implemented using thunk
export const fetchRestaurant = createAsyncThunk('restaurantList/fetchRestaurant', () => {
    const result = axios.get('/restaurant.json').then(response => response.data);
    return result;
});


const restaurantSlice = createSlice({
    name: 'restaurantSlice',
    // API call is an asynchronous function, so it uses a Promise.
    // A Promise has 3 states, so inside initialState we set keys for all 3 stages:
    initialState: {
        loading: false,      // pending state
        allRestaurant: [],   // fulfilled state
        searchResults: [],    // stores the list of restaurants after filtering
        error: ""            // rejected state
    },


    // In normal cases we use reducers to define actions, but for async thunks
    // we place the cases inside extraReducers:
    //extraReducers is used to handle the asynchronous Api call natutre  :  pending , fulfilled and rejected states of the async thunk
    extraReducers: (builder) => {
        // builder holds the result from the thunk
        builder.addCase(fetchRestaurant.pending, (state) => {  // addCase(whichSliceToTarget.pending)
            state.loading = true;
        });
        builder.addCase(fetchRestaurant.fulfilled, (state, action) => {
            state.loading = false;
            state.allRestaurant = action.payload;
            state.searchResults = action.payload;  // filtering in seperate array to maintain original list 
            state.error = "";
        });
        builder.addCase(fetchRestaurant.rejected, (state, action) => {
            state.loading = false;
            state.allRestaurant = [];
            state.searchResults = [];
            state.error = action.error.message;
        });
    },

    reducers: {
        searchRestuarant: (state, action) => {
            state.allRestaurant.restaurants = state.searchResults.restaurants.filter(item => item.neighborhood.toLowerCase().includes(action.payload.toLowerCase()))
        }
    }

});

export default restaurantSlice.reducer;

export const { searchRestuarant } = restaurantSlice.actions
