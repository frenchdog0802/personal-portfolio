import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon, UtensilsIcon, ImageIcon, PlusIcon, TrashIcon, XIcon, AlertCircleIcon, SearchIcon, ClockIcon, ChevronDownIcon, CalendarIcon, ListIcon, EditIcon, MoreHorizontalIcon, ChevronUpIcon, ShoppingCartIcon, CheckCircleIcon } from 'lucide-react';
import { usePantry } from '../contexts/PantryContext';
interface CalendarProps {
  onBack: () => void;
}
interface MissingIngredient {
  name: string;
  needed: number;
  available: number;
  unit: string;
}
export function Calendar({
  onBack
}: CalendarProps) {
  const {
    cookingHistory,
    addToCookingHistory,
    removeFromCookingHistory,
    recipes: storedRecipes,
    pantryItems,
    addToShoppingList
  } = usePantry();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showAddRecipeModal, setShowAddRecipeModal] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState<any>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>('');
  const [selectedMealType, setSelectedMealType] = useState('dinner');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [recentRecipes, setRecentRecipes] = useState<any[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // New state for ingredient check
  const [showMissingIngredientsModal, setShowMissingIngredientsModal] = useState(false);
  const [missingIngredients, setMissingIngredients] = useState<MissingIngredient[]>([]);
  const [pendingRecipe, setPendingRecipe] = useState<any>(null);
  const [isAddingToShoppingList, setIsAddingToShoppingList] = useState(false);
  // New state for view toggle
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  // List view week navigation state
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - dayOfWeek);
    startDate.setHours(0, 0, 0, 0);
    return startDate;
  });
  const [expandedDateGroups, setExpandedDateGroups] = useState<string[]>([]);
  const [showItemActions, setShowItemActions] = useState<string | null>(null);
  // NEW: Recipe detail modal state
  const [showRecipeDetailModal, setShowRecipeDetailModal] = useState(false);
  const [selectedRecipeForDetail, setSelectedRecipeForDetail] = useState<any>(null);
  // Get current month and year
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  // Get number of days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  // Get day of week of first day of month (0 = Sunday, 6 = Saturday)
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  // Create array of days for the calendar
  const calendarDays = Array.from({
    length: 42
  }, (_, i) => {
    const dayNumber = i - firstDayOfMonth + 1;
    if (dayNumber > 0 && dayNumber <= daysInMonth) {
      return dayNumber;
    }
    return null;
  });
  // Format date to YYYY-MM-DD for comparison
  const formatDateString = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  // Format date from Date object to YYYY-MM-DD
  const formatDateObj = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };
  // Check if a day has cooking history
  const hasCookingHistory = (day: number | null) => {
    if (!day) return false;
    const dateString = formatDateString(currentYear, currentMonth, day);
    return cookingHistory.some(item => item.date === dateString);
  };
  // Get cooking history for selected date
  const getHistoryForSelectedDate = () => {
    if (!selectedDate) return [];
    const dateString = formatDateString(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    return cookingHistory.filter(item => item.date === dateString);
  };
  // Group history by meal type
  const getHistoryByMealType = () => {
    const history = getHistoryForSelectedDate();
    return {
      breakfast: history.filter(item => item.type === 'breakfast'),
      lunch: history.filter(item => item.type === 'lunch'),
      dinner: history.filter(item => item.type === 'dinner'),
      snack: history.filter(item => item.type === 'snack')
    };
  };
  // Navigation functions
  const previousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    setSelectedDate(null);
  };
  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    setSelectedDate(null);
  };
  const handleDayClick = (day: number | null) => {
    if (!day) return;
    setSelectedDate(new Date(currentYear, currentMonth, day));
  };
  // Month names for header
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  // Day names for header
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // Get meal type color
  const getMealTypeColor = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'bg-blue-50 border-blue-100 text-blue-700';
      case 'lunch':
        return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'dinner':
        return 'bg-red-50 border-red-100 text-red-700';
      case 'snack':
        return 'bg-green-50 border-green-100 text-green-700';
      default:
        return 'bg-gray-50 border-gray-100 text-gray-700';
    }
  };
  const getMealTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };
  // Get meal type indicator color
  const getMealTypeIndicatorColor = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'bg-blue-500';
      case 'lunch':
        return 'bg-amber-500';
      case 'dinner':
        return 'bg-red-500';
      case 'snack':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };
  // Load recent recipes from local storage
  useEffect(() => {
    const storedRecentRecipes = localStorage.getItem('recentRecipes');
    if (storedRecentRecipes) {
      try {
        setRecentRecipes(JSON.parse(storedRecentRecipes));
      } catch (e) {
        console.error('Failed to parse recent recipes', e);
        setRecentRecipes([]);
      }
    }
  }, []);
  // Save recent recipes to local storage
  const updateRecentRecipes = (recipeId: string) => {
    const recipe = storedRecipes.find(r => r.id === recipeId);
    if (!recipe) return;
    const recipeInfo = {
      id: recipe.id,
      name: recipe.mealInfo ? recipe.mealInfo.name : `Groceries from ${recipe.store}`,
      type: recipe.mealInfo ? recipe.mealInfo.type : 'grocery',
      timestamp: Date.now()
    };
    const updatedRecents = recentRecipes.filter(r => r.id !== recipeId);
    updatedRecents.unshift(recipeInfo);
    const limitedRecents = updatedRecents.slice(0, 5);
    setRecentRecipes(limitedRecents);
    localStorage.setItem('recentRecipes', JSON.stringify(limitedRecents));
  };
  // Handle add recipe
  const handleOpenAddRecipe = () => {
    if (selectedDate) {
      setSelectedRecipeId('');
      setSelectedMealType('dinner');
      setSearchQuery('');
      setShowAddRecipeModal(true);
      setIsDropdownOpen(false);
    } else {
      const today = new Date();
      setSelectedDate(today);
      setSelectedRecipeId('');
      setSelectedMealType('dinner');
      setSearchQuery('');
      setShowAddRecipeModal(true);
      setIsDropdownOpen(false);
    }
  };
  // Handle recipe deletion
  const handleDeleteRecipe = (recipe: any) => {
    setRecipeToDelete(recipe);
    setShowDeleteConfirmation(true);
  };
  // Confirm recipe deletion
  const confirmDeleteRecipe = () => {
    if (recipeToDelete) {
      removeFromCookingHistory(recipeToDelete.recipeId, recipeToDelete.date);
      setShowDeleteConfirmation(false);
      setRecipeToDelete(null);
    }
  };
  // Filter recipes based on search query
  const filteredRecipes = storedRecipes.filter(recipe => {
    if (recipe.mealInfo) {
      return recipe.mealInfo.name.toLowerCase().includes(searchQuery.toLowerCase());
    } else if (recipe.store) {
      return recipe.store.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return false;
  });
  // Handle selecting a recipe from the dropdown
  const handleSelectRecipe = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    setIsDropdownOpen(false);
    const selectedRecipe = storedRecipes.find(r => r.id === recipeId);
    if (selectedRecipe) {
      if (selectedRecipe.mealInfo) {
        setSearchQuery(selectedRecipe.mealInfo.name);
      } else if (selectedRecipe.store) {
        setSearchQuery(`Groceries from ${selectedRecipe.store}`);
      }
    }
  };
  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);
  // Check for missing ingredients
  const checkMissingIngredients = (recipe: any): MissingIngredient[] => {
    if (!recipe.items || !Array.isArray(recipe.items)) {
      return [];
    }
    const missing: MissingIngredient[] = [];
    recipe.items.forEach((ingredient: any) => {
      const pantryItem = pantryItems.find(item => item.name.toLowerCase() === ingredient.name.toLowerCase());
      if (!pantryItem) {
        missing.push({
          name: ingredient.name,
          needed: ingredient.quantity,
          available: 0,
          unit: ingredient.unit
        });
      } else if (pantryItem.quantity < ingredient.quantity) {
        missing.push({
          name: ingredient.name,
          needed: ingredient.quantity,
          available: pantryItem.quantity,
          unit: ingredient.unit
        });
      }
    });
    return missing;
  };
  // Save recipe to calendar (with ingredient check)
  const handleSaveRecipe = () => {
    if (!selectedRecipeId) return;
    const recipe = storedRecipes.find(r => r.id === selectedRecipeId);
    if (!recipe) return;
    const missing = checkMissingIngredients(recipe);
    const dateString = selectedDate ? formatDateString(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()) : new Date().toISOString().split('T')[0];
    let recipeName = '';
    if (recipe.mealInfo) {
      recipeName = recipe.mealInfo.name;
    } else if (recipe.store) {
      recipeName = `Groceries from ${recipe.store}`;
    }
    const calendarRecipe = {
      id: `calendar-${Date.now()}`,
      name: recipeName,
      type: selectedMealType,
      date: dateString,
      recipeId: recipe.id,
      recipeName: recipeName,
      image: recipe.image || null
    };
    if (missing.length > 0) {
      setMissingIngredients(missing);
      setPendingRecipe(calendarRecipe);
      setShowMissingIngredientsModal(true);
    } else {
      addToCookingHistory(calendarRecipe);
      updateRecentRecipes(recipe.id);
      setSelectedRecipeId('');
      setSearchQuery('');
      setShowAddRecipeModal(false);
    }
  };
  // Handle adding missing ingredients to shopping list
  const handleAddToShoppingList = async () => {
    setIsAddingToShoppingList(true);
    missingIngredients.forEach(ingredient => {
      const quantityToAdd = ingredient.needed - ingredient.available;
      addToShoppingList({
        name: ingredient.name,
        quantity: quantityToAdd,
        unit: ingredient.unit
      });
    });
    await new Promise(resolve => setTimeout(resolve, 500));
    if (pendingRecipe) {
      addToCookingHistory(pendingRecipe);
      updateRecentRecipes(pendingRecipe.recipeId);
    }
    setIsAddingToShoppingList(false);
    setShowMissingIngredientsModal(false);
    setShowAddRecipeModal(false);
    setSelectedRecipeId('');
    setSearchQuery('');
    setPendingRecipe(null);
    setMissingIngredients([]);
  };
  // Handle skipping the shopping list step
  const handleSkipShoppingList = () => {
    if (pendingRecipe) {
      addToCookingHistory(pendingRecipe);
      updateRecentRecipes(pendingRecipe.recipeId);
    }
    setShowMissingIngredientsModal(false);
    setShowAddRecipeModal(false);
    setSelectedRecipeId('');
    setSearchQuery('');
    setPendingRecipe(null);
    setMissingIngredients([]);
  };
  // NEW: Handle clicking on a meal to show recipe details
  const handleMealClick = (item: any) => {
    const recipe = storedRecipes.find(r => r.id === item.recipeId);
    if (recipe) {
      setSelectedRecipeForDetail(recipe);
      setShowRecipeDetailModal(true);
    }
  };
  // Week navigation functions
  const goToPreviousWeek = () => {
    const newWeekStart = new Date(currentWeekStart);
    newWeekStart.setDate(currentWeekStart.getDate() - 7);
    setCurrentWeekStart(newWeekStart);
  };
  const goToNextWeek = () => {
    const newWeekStart = new Date(currentWeekStart);
    newWeekStart.setDate(currentWeekStart.getDate() + 7);
    setCurrentWeekStart(newWeekStart);
  };
  const goToCurrentWeek = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - dayOfWeek);
    startDate.setHours(0, 0, 0, 0);
    setCurrentWeekStart(startDate);
  };
  // Get week dates (7 consecutive days)
  const getWeekDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart);
      date.setDate(currentWeekStart.getDate() + i);
      dates.push(date);
    }
    return dates;
  };
  // Get list view data for the current week
  const getWeekViewData = () => {
    const weekDates = getWeekDates();
    const weekData: Record<string, any> = {};
    weekDates.forEach(date => {
      const dateString = formatDateObj(date);
      weekData[dateString] = [];
    });
    cookingHistory.forEach(item => {
      if (weekData.hasOwnProperty(item.date)) {
        weekData[item.date].push(item);
      }
    });
    return weekData;
  };
  // Format date for display
  const formatDisplayDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };
  // Format week range for display
  const getWeekRangeDisplay = () => {
    const weekStart = new Date(currentWeekStart);
    const weekEnd = new Date(currentWeekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    const formatOptions: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric'
    };
    if (weekStart.getFullYear() !== weekEnd.getFullYear()) {
      return `${weekStart.toLocaleDateString('en-US', {
        ...formatOptions,
        year: 'numeric'
      })} - ${weekEnd.toLocaleDateString('en-US', {
        ...formatOptions,
        year: 'numeric'
      })}`;
    }
    return `${weekStart.toLocaleDateString('en-US', formatOptions)} - ${weekEnd.toLocaleDateString('en-US', {
      ...formatOptions,
      year: 'numeric'
    })}`;
  };
  // Toggle date group expansion
  const toggleDateGroupExpansion = (date: string) => {
    if (expandedDateGroups.includes(date)) {
      setExpandedDateGroups(expandedDateGroups.filter(d => d !== date));
    } else {
      setExpandedDateGroups([...expandedDateGroups, date]);
    }
  };
  // Toggle item actions menu
  const toggleItemActions = (itemId: string) => {
    if (showItemActions === itemId) {
      setShowItemActions(null);
    } else {
      setShowItemActions(itemId);
    }
  };
  // Initialize expanded groups
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const weekData = getWeekViewData();
    if (weekData[today]) {
      setExpandedDateGroups([today]);
    } else if (Object.keys(weekData).length > 0) {
      setExpandedDateGroups([Object.keys(weekData)[0]]);
    }
  }, [currentWeekStart]);
  return <div className="flex flex-col w-full h-screen bg-gray-50">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <button onClick={onBack} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="Go back">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-xl font-bold">Calendar</h1>
          <button onClick={handleOpenAddRecipe} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="Add Recipe">
            <PlusIcon size={24} />
          </button>
        </div>
      </header>

      {/* Main Content with top padding for fixed header */}
      <main className="flex-1 overflow-y-auto pt-16 px-4 pb-4">
        {/* View Toggle */}
        <div className="flex justify-center mb-6 mt-4">
          <div className="inline-flex bg-white rounded-xl shadow-sm border border-gray-200 p-1">
            <button onClick={() => setViewMode('calendar')} className={`px-4 py-2 rounded-lg flex items-center text-sm font-medium transition-all ${viewMode === 'calendar' ? 'bg-red-500 text-white shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>
              <CalendarIcon size={16} className="mr-2" />
              Month View
            </button>
            <button onClick={() => setViewMode('list')} className={`px-4 py-2 rounded-lg flex items-center text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-red-500 text-white shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}>
              <ListIcon size={16} className="mr-2" />
              Week View
            </button>
          </div>
        </div>

        {viewMode === 'calendar' && <>
            {/* Calendar View */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
              {/* Month Navigation */}
              <div className="flex justify-between items-center mb-6">
                <button onClick={previousMonth} className="p-2 rounded-lg hover:bg-gray-50 text-gray-700 active:bg-gray-100 transition-colors" aria-label="Previous month">
                  <ChevronLeftIcon size={24} />
                </button>
                <h2 className="text-xl font-bold text-gray-800">
                  {monthNames[currentMonth]} {currentYear}
                </h2>
                <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-gray-50 text-gray-700 active:bg-gray-100 transition-colors" aria-label="Next month">
                  <ChevronRightIcon size={24} />
                </button>
              </div>

              {/* Calendar Grid */}
              <div>
                {/* Day names */}
                <div className="grid grid-cols-7 mb-2">
                  {dayNames.map(day => <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>)}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((day, index) => {
                const isToday = day === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear();
                const isSelected = selectedDate && day === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear();
                const hasHistory = hasCookingHistory(day);
                const dateString = day ? formatDateString(currentYear, currentMonth, day) : '';
                const dayMeals = day ? cookingHistory.filter(item => item.date === dateString) : [];
                const hasMealTypes = {
                  breakfast: dayMeals.some(meal => meal.type === 'breakfast'),
                  lunch: dayMeals.some(meal => meal.type === 'lunch'),
                  dinner: dayMeals.some(meal => meal.type === 'dinner'),
                  snack: dayMeals.some(meal => meal.type === 'snack')
                };
                return <div key={index} onClick={() => handleDayClick(day)} className={`
                          aspect-square p-2 rounded-xl relative flex flex-col justify-between
                          ${day ? 'cursor-pointer hover:bg-gray-50 active:bg-gray-100' : ''}
                          ${isSelected ? 'bg-red-50 border-2 border-red-400' : day ? 'bg-gray-50' : 'bg-transparent'}
                          ${isToday && !isSelected ? 'border-2 border-red-300' : ''}
                          transition-colors
                        `}>
                        {day && <>
                            <span className={`text-sm ${isToday ? 'font-bold text-red-600' : 'text-gray-700'}`}>
                              {day}
                            </span>
                            {hasHistory && <div className="flex flex-wrap gap-1 mt-1">
                                {hasMealTypes.breakfast && <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>}
                                {hasMealTypes.lunch && <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>}
                                {hasMealTypes.dinner && <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>}
                                {hasMealTypes.snack && <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>}
                              </div>}
                          </>}
                      </div>;
              })}
                </div>
              </div>
            </div>

            {/* Selected Date Details */}
            {selectedDate && <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {selectedDate.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
                  </h3>
                  <button onClick={handleOpenAddRecipe} className="flex items-center bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 active:bg-red-700 transition-colors font-medium shadow-sm">
                    <PlusIcon size={18} className="mr-2" />
                    Add Recipe
                  </button>
                </div>

                {getHistoryForSelectedDate().length > 0 ? <div>
                    <div className="flex items-center mb-4 space-x-4 flex-wrap">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        <span className="text-sm text-gray-600">Breakfast</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-amber-500 rounded-full mr-2"></div>
                        <span className="text-sm text-gray-600">Lunch</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                        <span className="text-sm text-gray-600">Dinner</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-sm text-gray-600">Snack</span>
                      </div>
                    </div>

                    {Object.entries(getHistoryByMealType()).map(([type, meals]) => {
              if (meals.length === 0) return null;
              return <div key={type} className="mb-6 last:mb-0">
                            <h4 className="text-base font-medium text-gray-700 mb-3">
                              {getMealTypeLabel(type)}:
                            </h4>
                            <div className="space-y-3">
                              {meals.map((item, index) => <div key={index} className={`p-4 rounded-xl border ${getMealTypeColor(type)} cursor-pointer hover:shadow-md transition-shadow`} onClick={() => handleMealClick(item)}>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center min-w-0 flex-1">
                                      <div className={`w-2 h-2 rounded-full mr-3 flex-shrink-0 ${type === 'breakfast' ? 'bg-blue-500' : type === 'lunch' ? 'bg-amber-500' : type === 'dinner' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                      <p className="font-medium text-gray-800 truncate">
                                        {item.recipeName}
                                      </p>
                                      {item.image && <ImageIcon size={16} className="ml-2 text-gray-400 flex-shrink-0" />}
                                    </div>
                                    <button onClick={e => {
                        e.stopPropagation();
                        handleDeleteRecipe(item);
                      }} className="p-2 rounded-full hover:bg-red-100 active:bg-red-200 text-red-500 transition-colors ml-3 flex-shrink-0" aria-label="Delete recipe">
                                      <TrashIcon size={18} />
                                    </button>
                                  </div>
                                </div>)}
                            </div>
                          </div>;
            })}
                  </div> : <div className="text-center py-8">
                    <p className="text-gray-500">
                      No meals recorded for this date.
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      Cook something delicious today!
                    </p>
                  </div>}
              </div>}
          </>}

        {/* Week View */}
        {viewMode === 'list' && <div>
            {/* Week Navigation Controls */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
              <div className="flex justify-between items-center">
                <button onClick={goToPreviousWeek} className="flex items-center text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 active:bg-gray-100">
                  <ChevronLeftIcon size={20} className="mr-1" />
                  Previous
                </button>
                <div className="flex items-center">
                  <button onClick={goToCurrentWeek} className="px-3 py-2 text-sm rounded-lg bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100 active:bg-blue-200 font-medium">
                    This Week
                  </button>
                  <span className="mx-4 font-medium text-gray-700">
                    {getWeekRangeDisplay()}
                  </span>
                </div>
                <button onClick={goToNextWeek} className="flex items-center text-gray-700 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 active:bg-gray-100">
                  Next
                  <ChevronRightIcon size={20} className="ml-1" />
                </button>
              </div>
            </div>

            {/* Week Days List */}
            <div className="space-y-4">
              {Object.entries(getWeekViewData()).sort(([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime()).map(([date, items]) => {
            const isExpanded = expandedDateGroups.includes(date);
            const hasItems = Array.isArray(items) && items.length > 0;
            return <div key={date} className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                      <div className={`px-5 py-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors ${hasItems ? 'bg-gray-50' : 'bg-white'}`} onClick={() => toggleDateGroupExpansion(date)}>
                        <div className="flex items-center">
                          <CalendarIcon size={20} className="text-gray-500 mr-3" />
                          <h3 className="font-medium text-gray-800">
                            {formatDisplayDate(date)}
                          </h3>
                          {hasItems && <span className="ml-3 bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
                              {items.length}
                            </span>}
                        </div>
                        {hasItems && (isExpanded ? <ChevronUpIcon size={20} className="text-gray-500" /> : <ChevronDownIcon size={20} className="text-gray-500" />)}
                      </div>

                      {isExpanded && hasItems && <div className="divide-y divide-gray-100">
                          {items.map((item: any) => <div key={`${item.recipeId}-${item.date}-${item.type}`} className="p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer" onClick={() => handleMealClick(item)}>
                              <div className="flex justify-between items-center">
                                <div className="flex items-center flex-1 min-w-0">
                                  <div className={`w-2 h-2 rounded-full mr-3 flex-shrink-0 ${getMealTypeIndicatorColor(item.type)}`}></div>
                                  <div className="min-w-0 flex-1">
                                    <p className="font-medium text-gray-800 truncate">
                                      {item.recipeName}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                      {getMealTypeLabel(item.type)}
                                    </p>
                                  </div>
                                </div>
                                <div className="relative ml-3">
                                  <button onClick={e => {
                        e.stopPropagation();
                        toggleItemActions(`${item.recipeId}-${item.date}-${item.type}`);
                      }} className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200">
                                    <MoreHorizontalIcon size={20} className="text-gray-500" />
                                  </button>
                                  {showItemActions === `${item.recipeId}-${item.date}-${item.type}` && <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-200 z-10">
                                      <button onClick={e => {
                          e.stopPropagation();
                          handleDeleteRecipe(item);
                          setShowItemActions(null);
                        }} className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 active:bg-red-100 flex items-center rounded-xl">
                                        <TrashIcon size={16} className="mr-2" />
                                        Remove
                                      </button>
                                    </div>}
                                </div>
                              </div>
                            </div>)}
                        </div>}

                      <div className="p-3 bg-gray-50 flex justify-center border-t border-gray-100">
                        <button onClick={e => {
                  e.stopPropagation();
                  setSelectedDate(new Date(date));
                  handleOpenAddRecipe();
                }} className="text-sm text-red-600 hover:text-red-700 active:text-red-800 flex items-center px-4 py-2 rounded-lg hover:bg-red-50 active:bg-red-100 font-medium">
                          <PlusIcon size={16} className="mr-2" />
                          Add meal
                        </button>
                      </div>
                    </div>;
          })}
            </div>
          </div>}
      </main>

      {/* Add Recipe Modal */}
      {showAddRecipeModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10 rounded-t-2xl">
              <h3 className="font-semibold text-gray-800 text-lg">
                Add Recipe
              </h3>
              <button onClick={() => setShowAddRecipeModal(false)} className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200">
                <XIcon size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-5">
              <div className="space-y-5">
                <div>
                  <label htmlFor="meal-date" className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input type="text" id="meal-date" value={selectedDate ? selectedDate.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              }) : new Date().toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })} readOnly className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-600" />
                </div>

                <div>
                  <label htmlFor="meal-type" className="block text-sm font-medium text-gray-700 mb-2">
                    Meal Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['breakfast', 'lunch', 'dinner', 'snack'].map(type => <button key={type} type="button" onClick={() => setSelectedMealType(type)} className={`py-3 px-4 rounded-xl border font-medium transition-all ${selectedMealType === type ? 'bg-red-500 border-red-500 text-white shadow-sm' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100'}`}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>)}
                  </div>
                </div>

                <div>
                  <label htmlFor="recipe-search" className="block text-sm font-medium text-gray-700 mb-2">
                    Select Recipe
                  </label>
                  <div className="relative" ref={dropdownRef}>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon size={18} className="text-gray-400" />
                      </div>
                      <input type="text" id="recipe-search" value={searchQuery} onChange={e => {
                    setSearchQuery(e.target.value);
                    setIsDropdownOpen(true);
                    setSelectedRecipeId('');
                  }} onClick={() => setIsDropdownOpen(true)} placeholder="Search for a recipe..." className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <ChevronDownIcon size={18} className="text-gray-400 cursor-pointer" onClick={() => setIsDropdownOpen(!isDropdownOpen)} />
                      </div>
                    </div>

                    {isDropdownOpen && <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-xl border border-gray-200 max-h-60 overflow-auto">
                        {recentRecipes.length > 0 && <div className="p-2">
                            <div className="flex items-center px-3 py-2 text-xs text-gray-500 font-medium">
                              <ClockIcon size={14} className="mr-2" />
                              <span>Recent</span>
                            </div>
                            {recentRecipes.map(recipe => {
                      const fullRecipe = storedRecipes.find(r => r.id === recipe.id);
                      if (!fullRecipe) return null;
                      return <div key={recipe.id} className="px-3 py-2 hover:bg-red-50 active:bg-red-100 cursor-pointer text-gray-800 rounded-lg" onClick={() => handleSelectRecipe(recipe.id)}>
                                  <div className="flex items-center">
                                    {recipe.type !== 'grocery' && <div className={`w-2 h-2 rounded-full mr-2 ${recipe.type === 'breakfast' ? 'bg-blue-500' : recipe.type === 'lunch' ? 'bg-amber-500' : recipe.type === 'dinner' ? 'bg-red-500' : 'bg-green-500'}`}></div>}
                                    <span className="truncate">
                                      {recipe.name}
                                    </span>
                                  </div>
                                </div>;
                    })}
                            <div className="border-t border-gray-100 my-1"></div>
                          </div>}

                        {filteredRecipes.length > 0 ? filteredRecipes.map(recipe => <div key={recipe.id} className="px-3 py-2 hover:bg-red-50 active:bg-red-100 cursor-pointer text-gray-800" onClick={() => handleSelectRecipe(recipe.id)}>
                              {recipe.mealInfo ? <div className="flex items-center">
                                  <div className={`w-2 h-2 rounded-full mr-2 ${recipe.mealInfo.type === 'breakfast' ? 'bg-blue-500' : recipe.mealInfo.type === 'lunch' ? 'bg-amber-500' : recipe.mealInfo.type === 'dinner' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                  <span className="truncate">
                                    {recipe.mealInfo.name}
                                  </span>
                                </div> : <div className="flex items-center">
                                  <span className="truncate">
                                    Groceries from {recipe.store}
                                  </span>
                                </div>}
                            </div>) : <div className="px-4 py-3 text-gray-500 text-center text-sm">
                            No recipes found
                          </div>}
                      </div>}
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowAddRecipeModal(false)} className="w-1/2 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 active:bg-gray-300 transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleSaveRecipe} disabled={!selectedRecipeId} className={`w-1/2 py-3 rounded-xl font-medium transition-colors ${selectedRecipeId ? 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                    Add Recipe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>}

      {/* NEW: Recipe Detail Modal */}
      {showRecipeDetailModal && selectedRecipeForDetail && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 z-10">
              <div className="p-5 flex justify-between items-start">
                <div className="flex-1 min-w-0 mr-4">
                  <h2 className="text-2xl font-bold text-gray-800 truncate">
                    {selectedRecipeForDetail.mealInfo ? selectedRecipeForDetail.mealInfo.name : `Groceries from ${selectedRecipeForDetail.store}`}
                  </h2>
                  {selectedRecipeForDetail.mealInfo && <div className="flex items-center mt-2">
                      <UtensilsIcon size={16} className="text-red-500 mr-2" />
                      <span className="text-sm text-gray-600">
                        {getMealTypeLabel(selectedRecipeForDetail.mealInfo.type)}
                      </span>
                    </div>}
                </div>
                <button onClick={() => {
              setShowRecipeDetailModal(false);
              setSelectedRecipeForDetail(null);
            }} className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 flex-shrink-0" aria-label="Close">
                  <XIcon size={24} className="text-gray-500" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              {/* Recipe Image */}
              {selectedRecipeForDetail.image && <div className="w-full h-64 relative">
                  <img src={selectedRecipeForDetail.image} alt={selectedRecipeForDetail.mealInfo?.name || 'Recipe'} className="w-full h-full object-cover" />
                </div>}

              <div className="p-6 space-y-6">
                {/* Recipe Info */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <CalendarIcon size={16} className="mr-2" />
                    <span>
                      {new Date(selectedRecipeForDetail.date).toLocaleDateString()}
                    </span>
                  </div>
                  {!selectedRecipeForDetail.mealInfo && <div className="font-semibold text-gray-800">
                      Total: ${selectedRecipeForDetail.total.toFixed(2)}
                    </div>}
                </div>

                {/* Ingredients Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <PackageIcon size={20} className="mr-2 text-red-500" />
                    {selectedRecipeForDetail.mealInfo ? 'Ingredients' : 'Items'}
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    {selectedRecipeForDetail.items.map((item: any, index: number) => <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                          <div className="flex items-center flex-1">
                            <div className="w-2 h-2 rounded-full bg-red-500 mr-3"></div>
                            <div>
                              <span className="font-medium text-gray-800 capitalize">
                                {item.name}
                              </span>
                              <span className="text-sm text-gray-500 ml-2">
                                ({item.quantity} {item.unit})
                              </span>
                            </div>
                          </div>
                          {!selectedRecipeForDetail.mealInfo && <span className="font-medium text-gray-700">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>}
                        </div>)}
                  </div>
                </div>

                {/* Additional Info */}
                {selectedRecipeForDetail.mealInfo && <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <p className="text-sm text-blue-800">
                      <span className="font-medium">Meal Type:</span>{' '}
                      {getMealTypeLabel(selectedRecipeForDetail.mealInfo.type)}
                    </p>
                  </div>}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
              <button onClick={() => {
            setShowRecipeDetailModal(false);
            setSelectedRecipeForDetail(null);
          }} className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-medium py-3 rounded-xl transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>}

      {/* Missing Ingredients Modal */}
      {showMissingIngredientsModal && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-xl max-w-md w-full max-h-[85vh] sm:max-h-[90vh] overflow-hidden animate-slide-up">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-start mb-2">
                <div className="p-2 bg-amber-50 rounded-xl mr-3">
                  <ShoppingCartIcon size={24} className="text-amber-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">
                    Some ingredients are missing
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Don't worry! I can add them to your shopping list.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 overflow-y-auto max-h-[50vh]">
              <div className="space-y-3">
                {missingIngredients.map((ingredient, index) => <div key={index} className="flex items-center justify-between p-3 bg-amber-50 border border-amber-100 rounded-xl">
                    <div className="flex items-center flex-1 min-w-0">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-3 flex-shrink-0"></div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-800 truncate capitalize">
                          {ingredient.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {ingredient.available > 0 ? <>
                              Need {ingredient.needed - ingredient.available}{' '}
                              more {ingredient.unit}
                            </> : <>
                              Need {ingredient.needed} {ingredient.unit}
                            </>}
                        </p>
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 space-y-3">
              <button onClick={handleAddToShoppingList} disabled={isAddingToShoppingList} className="w-full bg-red-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-red-600 active:bg-red-700 transition-all shadow-sm flex items-center justify-center disabled:opacity-50">
                {isAddingToShoppingList ? <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Adding to list...
                  </> : <>
                    <ShoppingCartIcon size={18} className="mr-2" />
                    Add to Shopping List
                  </>}
              </button>
              <button onClick={handleSkipShoppingList} disabled={isAddingToShoppingList} className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 active:bg-gray-300 transition-colors disabled:opacity-50">
                Skip for now
              </button>
              <p className="text-xs text-gray-500 text-center">
                You can always add ingredients later from the pantry
              </p>
            </div>
          </div>
        </div>}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmation && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full">
            <div className="p-6">
              <div className="flex items-center text-red-600 mb-4">
                <AlertCircleIcon size={24} className="mr-2" />
                <h3 className="text-lg font-semibold">Confirm Deletion</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Are you sure you want to remove this recipe from your calendar?
              </p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowDeleteConfirmation(false)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 rounded-xl transition-colors font-medium">
                  Cancel
                </button>
                <button onClick={confirmDeleteRecipe} className="px-4 py-2 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-xl transition-colors font-medium shadow-sm">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}