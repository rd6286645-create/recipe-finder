
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Container, Typography, Button,
  Card, CardMedia, CardContent
} from "@mui/material";

function Favourites() {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites") || "[]")
  );

  function removeFavourite(id) {
    const updated = favourites.filter(
      recipe => recipe.idMeal !== id
    );

    setFavourites(updated);
    localStorage.setItem(
      "favourites", JSON.stringify(updated)
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Button component={Link} to="/">
        Back to Home
      </Button>

      <Typography variant="h5">
        My Favourites
      </Typography>

      {favourites.length === 0 && (
        <p>No saved recipes yet.</p>
      )}

      {favourites.map(recipe => (
        <Card key={recipe.idMeal} sx={{ mt: 2 }}>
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

            <Button
              color="error"
              onClick={() => removeFavourite(recipe.idMeal)}
            >
              Remove
            </Button>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}

export default Favourites;
