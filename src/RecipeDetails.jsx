
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Typography, Button } from "@mui/material";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function getRecipe() {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.ok) {
          throw new Error("Unable to load recipe");
        }

        const data = await response.json();
        setRecipe(data.meals?.[0] || null);
      } catch {
        setError("Unable to load recipe.");
      } finally {
        setLoading(false);
      }
    }

    getRecipe();
  }, [id]);

  function saveFavourite() {
    const favourites = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );

    if (favourites.some(item => item.idMeal === recipe.idMeal)) {
      setMessage("Recipe already saved!");
      return;
    }

    favourites.push(recipe);
    localStorage.setItem("favourites", JSON.stringify(favourites));
    setMessage("Recipe saved!");
  }

  if (loading) return <p>Loading recipe...</p>;
  if (error) return <p>{error}</p>;
  if (!recipe) return <p>Recipe not found.</p>;

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Button component={Link} to="/">
        Back to Home
      </Button>

      <Typography variant="h5">
        {recipe.strMeal}
      </Typography>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{ width: "100%", borderRadius: 8 }}
      />

      <Typography variant="h6">
        Ingredients
      </Typography>

      <ul>
        {Array.from({ length: 20 }, (_, i) => i + 1)
          .filter(i => recipe[`strIngredient${i}`]?.trim())
          .map(i => (
            <li key={i}>
              {recipe[`strMeasure${i}`]}{" "}
              {recipe[`strIngredient${i}`]}
            </li>
          ))}
      </ul>

      <Typography variant="h6">
        Instructions
      </Typography>

      <p>{recipe.strInstructions}</p>

      <Button
        variant="contained"
        color="success"
        fullWidth
        onClick={saveFavourite}
      >
        Save Favourite
      </Button>

      <p>{message}</p>
    </Container>
  );
}

export default RecipeDetails;
