
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  AppBar, Toolbar, Typography, Container,
  TextField, Button, Card, CardMedia, CardContent
} from "@mui/material";

function App() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [validation, setValidation] = useState("");

  async function getRecipes(name) {
    setLoading(true);
    setError("");
    setRecipes([]);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`
      );

      if (!response.ok) {
        throw new Error("Unable to load recipes");
      }

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getRecipes("pasta");
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    if (search.trim().length < 2) {
      setValidation("Enter at least 2 letters");
      return;
    }

    setValidation("");
    getRecipes(search.trim());
  }

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "green" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Recipe Finder
          </Typography>

          <Button
            component={Link}
            to="/favourites"
            color="inherit"
          >
            Favourites
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ my: 3 }}>
        <Typography variant="h5">
          Find a Recipe
        </Typography>

        <form onSubmit={handleSearch}>
          <TextField
            label="Search recipes"
            fullWidth
            margin="normal"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            error={Boolean(validation)}
            helperText={validation}
          />

          <Button
            type="submit"
            variant="contained"
            color="success"
            fullWidth
          >
            Search
          </Button>
        </form>

        {loading && <p>Loading recipes...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && recipes.length === 0 && (
          <p>No recipes found.</p>
        )}

        {recipes.map((recipe) => (
          <Card key={recipe.idMeal} sx={{ marginTop: 2 }}>
            <CardMedia
              component="img"
              height="180"
              image={recipe.strMealThumb}
              alt={recipe.strMeal}
            />

            <CardContent>
              <Typography variant="h6">
                {recipe.strMeal}
              </Typography>

              <Typography>
                {recipe.strCategory}
              </Typography>

              <Button
                component={Link}
                to={`/recipe/${recipe.idMeal}`}
                color="success"
              >
                View Recipe
              </Button>
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
}

export default App;
