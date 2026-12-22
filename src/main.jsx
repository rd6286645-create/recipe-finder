
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";
import "./index.css";
import App from "./App.jsx";
import RecipeDetails from "./RecipeDetails.jsx";
import Favourites from "./Favourites.jsx";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2e7d32"
    }
  },
  typography: {
    fontFamily: "Arial, sans-serif"
  }
});

createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
);
