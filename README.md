# Restaurant Finder

A responsive restaurant discovery web application built with React and Redux Toolkit, featuring neighborhood search filtering, dynamic detail views, operating hours, and customer reviews.

## Tech Stack
- **Frontend:** React, Vite, React Router DOM
- **State Management:** Redux Toolkit (`createSlice`, `createAsyncThunk`)
- **Styling:** React-Bootstrap, Bootswatch Theme

## Key Features
- **Restaurant Grid (`Home`, `RestCard`):** Fetches and displays restaurant listings from local JSON data via Redux async thunks.
- **Reversible Neighborhood Filter (`restaurantSlice`):** Filters restaurants by neighborhood in real time without mutating the source list.
- **Dynamic Detail Page (`RestView`):** Reload-safe routing with an interactive operating hours modal and collapsible customer reviews.

## Run Locally
```bash
git clone [https://github.com/kevinvagz/restaurant-finder.git](https://github.com/kevinvagz/restaurant-finder.git)
cd restaurant-finder
npm install
npm run dev
