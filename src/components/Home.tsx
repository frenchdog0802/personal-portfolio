import React from 'react';
import { ChefHatIcon, CalendarIcon, ClipboardListIcon, PackageIcon, ShoppingCartIcon, UtensilsIcon, SettingsIcon } from 'lucide-react';
import { usePantry } from '../contexts/PantryContext';
import { useAuth } from '../contexts/AuthContext';
interface HomeProps {
  onCookWithWhatIHave: () => void;
  onViewCalendar: () => void;
  onManagePantry: () => void;
  onQuickLog: () => void;
  onShoppingList: () => void;
  onRecipeManager: () => void;
  onSettings: () => void;
}
export function Home({
  onCookWithWhatIHave,
  onViewCalendar,
  onManagePantry,
  onQuickLog,
  onShoppingList,
  onRecipeManager,
  onSettings
}: HomeProps) {
  const {
    shoppingList,
    pantryItems
  } = usePantry();
  const {
    user
  } = useAuth();
  // Count items that need to be bought (in shopping list)
  const itemsToBuy = shoppingList.filter(item => !item.purchased).length;
  return <div className="flex flex-col w-full h-screen bg-white">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">OrganizEat</h1>
          <div className="flex items-center">
            <button onClick={onViewCalendar} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30 mr-2" aria-label="View Calendar">
              <CalendarIcon size={20} />
            </button>
            <button onClick={onSettings} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="Settings">
              <SettingsIcon size={20} />
            </button>
          </div>
        </div>
      </header>
      {/* Main Content with top padding for fixed header */}
      <main className="flex-1 overflow-y-auto pt-14 px-4 pb-4">
        {/* User Welcome */}
        {user && <div className="mb-6 mt-4">
            <h2 className="text-xl font-medium text-gray-800">
              Welcome, {user.name}!
            </h2>
          </div>}
        {/* Hero Section */}
        <div className="my-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Cook Smarter, Not Harder
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto text-sm">
            Discover recipes with ingredients you already have and track your
            cooking journey
          </p>
        </div>
        {/* Kitchen Stats */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
          <h3 className="font-medium text-gray-700 mb-4 text-base">
            My Kitchen Stats
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-red-600 mb-1">
                {pantryItems.length}
              </div>
              <p className="text-gray-600 text-sm">Items in Pantry</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:bg-blue-50 hover:border-blue-100 active:bg-blue-100 transition-colors" onClick={onShoppingList}>
              <div className="flex items-center">
                <div className="text-2xl font-bold text-blue-600 mb-1 mr-2">
                  {itemsToBuy}
                </div>
                {itemsToBuy > 0 && <ShoppingCartIcon size={18} className="text-blue-600" />}
              </div>
              <p className="text-gray-600 text-sm">Items to Buy</p>
            </div>
          </div>
        </div>
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button onClick={onQuickLog} className="flex flex-col items-center justify-center p-4 bg-red-50 rounded-xl border border-red-100 hover:bg-red-100 active:bg-red-200 transition-colors">
            <ClipboardListIcon size={28} className="text-red-600 mb-2" />
            <span className="text-gray-800 font-medium text-sm">Quick Log</span>
            <span className="text-xs text-gray-500 mt-1 text-center">
              Record what you cooked
            </span>
          </button>
          <button onClick={onManagePantry} className="flex flex-col items-center justify-center p-4 bg-amber-50 rounded-xl border border-amber-100 hover:bg-amber-100 active:bg-amber-200 transition-colors">
            <PackageIcon size={28} className="text-amber-600 mb-2" />
            <span className="text-gray-800 font-medium text-sm">Inventory</span>
            <span className="text-xs text-gray-500 mt-1 text-center">
              Manage ingredients
            </span>
          </button>
          <button onClick={onShoppingList} className="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 active:bg-blue-200 transition-colors">
            <ShoppingCartIcon size={28} className="text-blue-600 mb-2" />
            <span className="text-gray-800 font-medium text-sm">
              Shopping List
            </span>
            <div className="flex items-center justify-center mt-1">
              <span className="text-xs text-gray-500">Items to Buy: </span>
              <span className="ml-1 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                {itemsToBuy}
              </span>
            </div>
          </button>
          <button onClick={onRecipeManager} className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 active:bg-green-200 transition-colors">
            <UtensilsIcon size={28} className="text-green-600 mb-2" />
            <span className="text-gray-800 font-medium text-sm">Recipes</span>
            <span className="text-xs text-gray-500 mt-1 text-center">
              Manage your recipes
            </span>
          </button>
        </div>
        {/* Featured Image */}
        <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6 shadow-lg">
          <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Food preparation with fresh ingredients" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <button onClick={onCookWithWhatIHave} className="flex items-center justify-center gap-2 bg-white hover:bg-gray-100 active:bg-gray-200 text-red-600 font-semibold py-3 px-6 rounded-xl shadow-lg transition-colors duration-200 mx-auto">
              <ChefHatIcon size={22} />
              <span className="text-base">Cook with what I have</span>
            </button>
          </div>
        </div>
      </main>
    </div>;
}