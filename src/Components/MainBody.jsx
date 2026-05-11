import React from "react";
import ClaudRecipe from "./ClaudeRecipe";
import IngredList from "./IngredientsList";
import { getRecipeFromMistral } from "../ai"
export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const recipeSection = React.useRef(null) // used ref to scoll to recipe section upon loading recipe , also since it is easily mutbale to so set function required
      console.log(recipeSection)
  const [recipe, setRecipe] = React.useState("");
  const ingredientsListItems = ingredients.map((ingredient) => (
    <li key={ingredient}>{ingredient}</li>
  ));

  
  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  React.useEffect(
    () => {
      if(recipe != null && recipeSection.current != null)
     recipeSection.current.scrollIntoView({behavior:"smooth"})
    },[recipe]
  )

  async function showRecipe(){
    //setRecipeShown(prevShown => !prevShown)
    const generatedRecipe = await getRecipeFromMistral(ingredients)
    setRecipe(generatedRecipe)
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
    {ingredients.length > 0 && <IngredList ref={recipeSection} showRecipe={showRecipe} ingredients={ingredients} className="ingredients-list" aria-live="polite"/>}
     {recipe && <ClaudRecipe recipe={recipe} />}
    </main>
  );
}
