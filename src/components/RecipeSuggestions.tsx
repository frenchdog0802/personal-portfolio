import React from 'react';
import { ArrowLeftIcon, ShoppingCartIcon } from 'lucide-react';
import { usePantry } from '../contexts/PantryContext';
import { RecipeCard } from './RecipeCard';
interface RecipeSuggestionsProps {
  onSelectRecipe: (recipe: any) => void;
  onBack: () => void;
}
export function RecipeSuggestions({
  onSelectRecipe,
  onBack
}: RecipeSuggestionsProps) {
  const {
    recipes,
    pantryItems
  } = usePantry();
  // Filter recipes based on available ingredients
  const cookNowRecipes = recipes.filter(recipe => recipe.ingredients.every(ingredient => pantryItems.some(item => item.name.toLowerCase() === ingredient.name.toLowerCase() && item.quantity >= ingredient.quantity)));
  const needsOneItemRecipes = recipes.filter(recipe => {
    const missingIngredients = recipe.ingredients.filter(ingredient => !pantryItems.some(item => item.name.toLowerCase() === ingredient.name.toLowerCase() && item.quantity >= ingredient.quantity));
    return missingIngredients.length === 1;
  });
  return <div className="flex flex-col w-full h-screen bg-gray-50">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <button onClick={onBack} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="Go back">
            <ArrowLeftIcon size={20} />
          </button>
          <h1 className="text-lg font-semibold">Recipe Suggestions</h1>
          <div className="w-10"></div>
        </div>
      </header>
      {/* Main Content with top padding for fixed header */}
      <main className="flex-1 overflow-y-auto pt-14 px-4 pb-4">
        <div className="mb-6 mt-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Cook Now</h2>
          <p className="text-gray-600 mb-4 text-sm">
            Recipes you can make with what you have
          </p>
          {cookNowRecipes.length > 0 ? <div className="space-y-4">
              {cookNowRecipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} onSelect={() => onSelectRecipe(recipe)} readiness="ready" />)}
            </div> : <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
              <p className="text-gray-500 text-sm">
                No recipes available with current ingredients.
              </p>
            </div>}
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Almost There</h2>
          <p className="text-gray-600 mb-4 text-sm">
            Just missing one ingredient to make these
          </p>
          {needsOneItemRecipes.length > 0 ? <div className="space-y-4">
              {needsOneItemRecipes.map(recipe => {
            const missingIngredient = recipe.ingredients.find(ingredient => !pantryItems.some(item => item.name.toLowerCase() === ingredient.name.toLowerCase() && item.quantity >= ingredient.quantity));
            return <RecipeCard key={recipe.id} recipe={recipe} onSelect={() => onSelectRecipe(recipe)} readiness="missing-one" missingIngredient={missingIngredient} />;
          })}
            </div> : <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
              <p className="text-gray-500 text-sm">
                No recipes available needing just one item.
              </p>
            </div>}
        </div>
      </main>
    </div>;
}