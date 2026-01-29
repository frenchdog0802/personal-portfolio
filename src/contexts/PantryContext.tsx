import React, { useState, createContext, useContext } from 'react';
import { initialPantryItems } from '../utils/pantryData';
import { recipes } from '../utils/recipeData';
interface CookingHistoryItem {
  date: string; // ISO date string
  recipeId: number | string;
  recipeName: string;
  type?: string; // meal type: breakfast, lunch, dinner, snack
  image?: string | null; // optional meal image
}
interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  purchased: boolean;
}
interface MealInfo {
  name: string;
  type: string;
}
interface Recipe {
  id: string;
  date: string;
  store: string;
  items: {
    name: string;
    quantity: number;
    unit: string;
    price: number;
  }[];
  total: number;
  image?: string;
  mealInfo?: MealInfo; // Optional field for meal recipes
}
interface PantryItem {
  name: string;
  quantity: number;
  unit: string;
  expiryDate?: string; // Optional expiry date
}
interface PantryContextType {
  pantryItems: PantryItem[];
  recipes: any[];
  cookingHistory: CookingHistoryItem[];
  shoppingList: ShoppingListItem[];
  storedRecipes: Recipe[];
  updatePantryItems: (items: PantryItem[]) => void;
  addToCookingHistory: (recipe: any) => void;
  updateCookingHistory: (history: CookingHistoryItem[]) => void;
  removeFromCookingHistory: (recipeId: string, date: string) => void;
  addToShoppingList: (item: Omit<ShoppingListItem, 'id' | 'purchased'>) => void;
  updateShoppingList: (items: ShoppingListItem[]) => void;
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  updateRecipe: (recipe: Recipe) => void;
  deleteRecipe: (id: string) => void;
}
const PantryContext = createContext<PantryContextType | undefined>(undefined);
export function PantryProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(initialPantryItems);
  const [cookingHistory, setCookingHistory] = useState<CookingHistoryItem[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [storedRecipes, setStoredRecipes] = useState<Recipe[]>([]);
  const updatePantryItems = (items: PantryItem[]) => {
    setPantryItems(items);
  };
  const addToCookingHistory = (recipe: any) => {
    const historyItem: CookingHistoryItem = {
      date: recipe.date || new Date().toISOString().split('T')[0],
      recipeId: recipe.id,
      recipeName: recipe.name,
      type: recipe.type || 'dinner',
      image: recipe.image || null
    };
    setCookingHistory(prev => [...prev, historyItem]);
  };
  const updateCookingHistory = (history: CookingHistoryItem[]) => {
    setCookingHistory(history);
  };
  const removeFromCookingHistory = (recipeId: string, date: string) => {
    setCookingHistory(prev => prev.filter(item => !(item.recipeId === recipeId && item.date === date)));
  };
  const addToShoppingList = (item: Omit<ShoppingListItem, 'id' | 'purchased'>) => {
    const newItem = {
      ...item,
      id: `shopping-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      purchased: false
    };
    setShoppingList(prev => [...prev, newItem]);
  };
  const updateShoppingList = (items: ShoppingListItem[]) => {
    setShoppingList(items);
  };
  const addRecipe = (recipe: Omit<Recipe, 'id'>) => {
    const newRecipe = {
      ...recipe,
      id: `recipe-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
    };
    setStoredRecipes(prev => [...prev, newRecipe]);
  };
  const updateRecipe = (recipe: Recipe) => {
    setStoredRecipes(prev => prev.map(r => r.id === recipe.id ? recipe : r));
  };
  const deleteRecipe = (id: string) => {
    setStoredRecipes(prev => prev.filter(r => r.id !== id));
  };
  return <PantryContext.Provider value={{
    pantryItems,
    recipes,
    cookingHistory,
    shoppingList,
    storedRecipes,
    updatePantryItems,
    addToCookingHistory,
    updateCookingHistory,
    removeFromCookingHistory,
    addToShoppingList,
    updateShoppingList,
    addRecipe,
    updateRecipe,
    deleteRecipe
  }}>
      {children}
    </PantryContext.Provider>;
}
export function usePantry() {
  const context = useContext(PantryContext);
  if (context === undefined) {
    throw new Error('usePantry must be used within a PantryProvider');
  }
  return context;
}