import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeftIcon, PlusIcon, TrashIcon, SearchIcon, CalendarIcon, EditIcon, XIcon, ImageIcon, PackageIcon, UtensilsIcon, FolderIcon, ChevronRightIcon, HomeIcon, MoreVerticalIcon, FolderPlusIcon, PencilIcon, AlertCircleIcon, ChevronDownIcon } from 'lucide-react';
import { usePantry } from '../contexts/PantryContext';
interface RecipeManagerProps {
  onBack: () => void;
}
// Define folder type
interface Folder {
  id: string;
  name: string;
  createdAt: number;
}
export function RecipeManager({
  onBack
}: RecipeManagerProps) {
  const {
    recipes: storedRecipes,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    updatePantryItems,
    pantryItems
  } = usePantry();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  // Folders state
  const [folders, setFolders] = useState<Folder[]>([]);
  const [currentFolder, setCurrentFolder] = useState<Folder | null>(null);
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null);
  const [showFolderActions, setShowFolderActions] = useState<string | null>(null);
  const [showDeleteFolderConfirmation, setShowDeleteFolderConfirmation] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState<Folder | null>(null);
  // Ingredient search dropdown state
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const [itemSearchQuery, setItemSearchQuery] = useState<string>('');
  const [showIngredientDropdown, setShowIngredientDropdown] = useState(false);
  const ingredientDropdownRef = useRef<HTMLDivElement>(null);
  const [newRecipe, setNewRecipe] = useState({
    date: new Date().toISOString().split('T')[0],
    store: '',
    items: [{
      name: '',
      quantity: 1,
      unit: '',
      price: 0
    }],
    total: 0,
    image: null as string | null,
    mealInfo: null as any,
    folderId: '' as string
  });
  // Load folders from localStorage
  useEffect(() => {
    const savedFolders = localStorage.getItem('recipeFolders');
    if (savedFolders) {
      try {
        setFolders(JSON.parse(savedFolders));
      } catch (e) {
        console.error('Failed to parse folders', e);
        initializeDefaultFolders();
      }
    } else {
      initializeDefaultFolders();
    }
  }, []);
  // Initialize default folders
  const initializeDefaultFolders = () => {
    const defaultFolders = [{
      id: 'uncategorized',
      name: 'Uncategorized',
      createdAt: Date.now()
    }, {
      id: 'favorites',
      name: 'Favorites',
      createdAt: Date.now()
    }, {
      id: 'breakfast',
      name: 'Breakfast',
      createdAt: Date.now()
    }, {
      id: 'lunch',
      name: 'Lunch',
      createdAt: Date.now()
    }, {
      id: 'dinner',
      name: 'Dinner',
      createdAt: Date.now()
    }];
    setFolders(defaultFolders);
    localStorage.setItem('recipeFolders', JSON.stringify(defaultFolders));
  };
  // Save folders to localStorage
  useEffect(() => {
    localStorage.setItem('recipeFolders', JSON.stringify(folders));
  }, [folders]);
  // Add folder to recipe if it doesn't exist
  useEffect(() => {
    const recipesWithoutFolder = storedRecipes.filter(recipe => !recipe.folderId);
    if (recipesWithoutFolder.length > 0) {
      recipesWithoutFolder.forEach(recipe => {
        updateRecipe({
          ...recipe,
          folderId: 'uncategorized'
        });
      });
    }
  }, [storedRecipes]);
  // Close ingredient dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ingredientDropdownRef.current && !ingredientDropdownRef.current.contains(event.target as Node)) {
        setShowIngredientDropdown(false);
        setActiveItemIndex(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  // Filter recipes
  const filteredRecipes = storedRecipes.filter(recipe => {
    if (currentFolder && recipe.folderId !== currentFolder.id) {
      return false;
    }
    const matchesSearch = recipe.store && recipe.store.toLowerCase().includes(searchQuery.toLowerCase()) || recipe.items && recipe.items.some(item => item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) || recipe.mealInfo && recipe.mealInfo.name && recipe.mealInfo.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'meals') {
      return matchesSearch && !!recipe.mealInfo;
    } else if (activeTab === 'groceries') {
      return matchesSearch && !recipe.mealInfo;
    }
    return matchesSearch;
  });
  // Filter pantry items based on search query
  const getFilteredPantryItems = (query: string) => {
    if (!query.trim()) return pantryItems.slice(0, 10); // Show first 10 if no query
    return pantryItems.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  };
  // Handle selecting an ingredient from dropdown
  const handleSelectIngredient = (pantryItem: any, index: number) => {
    if (isEditing && selectedRecipe) {
      const updatedItems = [...selectedRecipe.items];
      updatedItems[index] = {
        ...updatedItems[index],
        name: pantryItem.name,
        unit: pantryItem.unit
      };
      setSelectedRecipe({
        ...selectedRecipe,
        items: updatedItems
      });
    } else {
      const updatedItems = [...newRecipe.items];
      updatedItems[index] = {
        ...updatedItems[index],
        name: pantryItem.name,
        unit: pantryItem.unit
      };
      setNewRecipe({
        ...newRecipe,
        items: updatedItems
      });
    }
    setShowIngredientDropdown(false);
    setActiveItemIndex(null);
    setItemSearchQuery('');
  };
  // Folder management functions
  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const newFolder: Folder = {
      id: `folder-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      name: newFolderName.trim(),
      createdAt: Date.now()
    };
    setFolders([...folders, newFolder]);
    setNewFolderName('');
    setShowAddFolder(false);
  };
  const handleUpdateFolder = () => {
    if (!editingFolder || !newFolderName.trim()) return;
    const updatedFolders = folders.map(folder => folder.id === editingFolder.id ? {
      ...folder,
      name: newFolderName.trim()
    } : folder);
    setFolders(updatedFolders);
    setEditingFolder(null);
    setNewFolderName('');
  };
  const handleDeleteFolder = () => {
    if (!folderToDelete) return;
    storedRecipes.filter(recipe => recipe.folderId === folderToDelete.id).forEach(recipe => {
      updateRecipe({
        ...recipe,
        folderId: 'uncategorized'
      });
    });
    setFolders(folders.filter(folder => folder.id !== folderToDelete.id));
    setFolderToDelete(null);
    setShowDeleteFolderConfirmation(false);
    if (currentFolder && currentFolder.id === folderToDelete.id) {
      setCurrentFolder(null);
    }
  };
  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = event => {
        if (isEditing && selectedRecipe) {
          setSelectedRecipe({
            ...selectedRecipe,
            image: event.target?.result as string
          });
        } else {
          setNewRecipe({
            ...newRecipe,
            image: event.target?.result as string
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };
  // Add a new item to the recipe
  const handleAddRecipeItem = () => {
    if (isEditing && selectedRecipe) {
      setSelectedRecipe({
        ...selectedRecipe,
        items: [...selectedRecipe.items, {
          name: '',
          quantity: 1,
          unit: '',
          price: 0
        }]
      });
    } else {
      setNewRecipe({
        ...newRecipe,
        items: [...newRecipe.items, {
          name: '',
          quantity: 1,
          unit: '',
          price: 0
        }]
      });
    }
  };
  // Update recipe item
  const handleUpdateRecipeItem = (index: number, field: string, value: any) => {
    if (isEditing && selectedRecipe) {
      const updatedItems = [...selectedRecipe.items];
      updatedItems[index] = {
        ...updatedItems[index],
        [field]: field === 'price' || field === 'quantity' ? parseFloat(value) || 0 : value
      };
      setSelectedRecipe({
        ...selectedRecipe,
        items: updatedItems,
        total: selectedRecipe.mealInfo ? 0 : updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      });
    } else {
      const updatedItems = [...newRecipe.items];
      updatedItems[index] = {
        ...updatedItems[index],
        [field]: field === 'price' || field === 'quantity' ? parseFloat(value) || 0 : value
      };
      setNewRecipe({
        ...newRecipe,
        items: updatedItems,
        total: newRecipe.mealInfo ? 0 : updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      });
    }
  };
  // Update meal info
  const handleUpdateMealInfo = (field: string, value: string) => {
    if (isEditing && selectedRecipe && selectedRecipe.mealInfo) {
      setSelectedRecipe({
        ...selectedRecipe,
        mealInfo: {
          ...selectedRecipe.mealInfo,
          [field]: value
        }
      });
    }
  };
  // Remove recipe item
  const handleRemoveRecipeItem = (index: number) => {
    if (isEditing && selectedRecipe) {
      const updatedItems = selectedRecipe.items.filter((_, i) => i !== index);
      setSelectedRecipe({
        ...selectedRecipe,
        items: updatedItems,
        total: selectedRecipe.mealInfo ? 0 : updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      });
    } else {
      const updatedItems = newRecipe.items.filter((_, i) => i !== index);
      setNewRecipe({
        ...newRecipe,
        items: updatedItems,
        total: newRecipe.mealInfo ? 0 : updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      });
    }
  };
  // Save recipe
  const handleSaveRecipe = () => {
    if (isEditing && selectedRecipe) {
      updateRecipe(selectedRecipe);
      setSelectedRecipe(null);
      setIsEditing(false);
    } else {
      const recipeToAdd = {
        ...newRecipe,
        folderId: newRecipe.folderId || (currentFolder ? currentFolder.id : 'uncategorized')
      };
      addRecipe(recipeToAdd);
      setNewRecipe({
        date: new Date().toISOString().split('T')[0],
        store: '',
        items: [{
          name: '',
          quantity: 1,
          unit: '',
          price: 0
        }],
        total: 0,
        image: null,
        mealInfo: null,
        folderId: currentFolder ? currentFolder.id : 'uncategorized'
      });
      setShowAddRecipe(false);
    }
  };
  // Add items from recipe to pantry
  const handleAddItemsToPantry = (recipeItems: any[]) => {
    const updatedPantry = [...pantryItems];
    recipeItems.forEach(item => {
      const existingItemIndex = updatedPantry.findIndex(pantryItem => pantryItem.name.toLowerCase() === item.name.toLowerCase());
      if (existingItemIndex >= 0) {
        updatedPantry[existingItemIndex] = {
          ...updatedPantry[existingItemIndex],
          quantity: updatedPantry[existingItemIndex].quantity + item.quantity
        };
      } else if (item.name.trim()) {
        updatedPantry.push({
          name: item.name,
          quantity: item.quantity,
          unit: item.unit
        });
      }
    });
    updatePantryItems(updatedPantry);
  };
  // Get meal type label
  const getMealTypeLabel = (type: string) => {
    switch (type) {
      case 'breakfast':
        return 'Breakfast';
      case 'lunch':
        return 'Lunch';
      case 'dinner':
        return 'Dinner';
      case 'snack':
        return 'Snack';
      default:
        return 'Meal';
    }
  };
  // Handle starting to add a recipe from a folder
  const handleAddRecipeInFolder = (folder: Folder) => {
    setNewRecipe({
      ...newRecipe,
      folderId: folder.id
    });
    setShowAddRecipe(true);
  };
  return <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-5 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <button onClick={onBack} className="p-2 rounded-full hover:bg-white/20 transition-colors" aria-label="Go back">
            <ArrowLeftIcon size={24} />
          </button>
          <h1 className="text-xl font-bold">Recipe Manager</h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-5">
        {!showAddRecipe && !selectedRecipe ? <>
            {/* Breadcrumb Navigation */}
            <div className="flex items-center mb-4 text-sm">
              <button onClick={() => setCurrentFolder(null)} className="flex items-center text-gray-600 hover:text-gray-900">
                <HomeIcon size={16} className="mr-1" />
                <span>Categories</span>
              </button>
              {currentFolder && <>
                  <ChevronRightIcon size={16} className="mx-2 text-gray-400" />
                  <span className="text-gray-800 font-medium">
                    {currentFolder.name}
                  </span>
                </>}
            </div>

            {/* Folder View */}
            {!currentFolder ? <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-800">
                    Recipe Categories
                  </h2>
                  <button onClick={() => {
              setNewFolderName('');
              setShowAddFolder(true);
            }} className="flex items-center text-sm bg-red-50 text-red-600 px-3 py-1.5 rounded-lg border border-red-100 hover:bg-red-100 transition-colors">
                    <FolderPlusIcon size={16} className="mr-1" />
                    New Category
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {folders.map(folder => <div key={folder.id} className="relative bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                      <div className="p-4 cursor-pointer" onClick={() => setCurrentFolder(folder)}>
                        <div className="flex items-center mb-2">
                          <FolderIcon size={20} className="text-amber-500 mr-2" />
                          <h3 className="font-medium text-gray-800">
                            {folder.name}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-500">
                          {storedRecipes.filter(r => r.folderId === folder.id).length}{' '}
                          recipes
                        </p>
                      </div>
                      {/* Folder actions */}
                      <div className="absolute top-2 right-2">
                        <button onClick={e => {
                  e.stopPropagation();
                  setShowFolderActions(showFolderActions === folder.id ? null : folder.id);
                }} className="p-1 rounded-full hover:bg-gray-100">
                          <MoreVerticalIcon size={16} className="text-gray-500" />
                        </button>
                        {showFolderActions === folder.id && <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                            <button onClick={e => {
                    e.stopPropagation();
                    setEditingFolder(folder);
                    setNewFolderName(folder.name);
                    setShowFolderActions(null);
                  }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center" disabled={folder.id === 'uncategorized'}>
                              <PencilIcon size={14} className="mr-2" />
                              Rename
                            </button>
                            <button onClick={e => {
                    e.stopPropagation();
                    handleAddRecipeInFolder(folder);
                    setShowFolderActions(null);
                  }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                              <PlusIcon size={14} className="mr-2" />
                              Add Recipe
                            </button>
                            {folder.id !== 'uncategorized' && <button onClick={e => {
                    e.stopPropagation();
                    setFolderToDelete(folder);
                    setShowDeleteFolderConfirmation(true);
                    setShowFolderActions(null);
                  }} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center">
                                <TrashIcon size={14} className="mr-2" />
                                Delete
                              </button>}
                          </div>}
                      </div>
                      <div className="absolute bottom-2 right-2">
                        <button onClick={e => {
                  e.stopPropagation();
                  handleAddRecipeInFolder(folder);
                }} className="p-1 rounded-full bg-red-50 hover:bg-red-100 text-red-600" aria-label="Add recipe">
                          <PlusIcon size={16} />
                        </button>
                      </div>
                    </div>)}
                </div>
              </div> : <>
                {/* Tabs */}
                <div className="flex mb-6 bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
                  <button onClick={() => setActiveTab('all')} className={`flex-1 py-3 px-4 font-medium ${activeTab === 'all' ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}>
                    All
                  </button>
                  <button onClick={() => setActiveTab('meals')} className={`flex-1 py-3 px-4 font-medium ${activeTab === 'meals' ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}>
                    Meals
                  </button>
                  <button onClick={() => setActiveTab('groceries')} className={`flex-1 py-3 px-4 font-medium ${activeTab === 'groceries' ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}>
                    Groceries
                  </button>
                </div>

                {/* Search Bar */}
                <div className="relative mb-6">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon size={18} className="text-gray-400" />
                  </div>
                  <input type="text" placeholder="Search recipes..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" />
                </div>

                {/* Add New Recipe Button */}
                <button onClick={() => {
            setNewRecipe({
              ...newRecipe,
              folderId: currentFolder.id
            });
            setShowAddRecipe(true);
          }} className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-medium py-3 px-4 rounded-xl mb-6 shadow-sm transition-colors">
                  <PlusIcon size={18} />
                  <span>Add New Recipe</span>
                </button>

                {/* Recipes List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <h2 className="font-semibold text-gray-800">
                      {activeTab === 'all' ? 'All Records' : activeTab === 'meals' ? 'Meal Records' : 'Grocery Recipes'}
                    </h2>
                  </div>
                  {filteredRecipes.length === 0 ? <div className="p-6 text-center">
                      <p className="text-gray-500">No recipes found</p>
                      {searchQuery && <p className="text-gray-400 text-sm mt-1">
                          Try a different search term
                        </p>}
                    </div> : <ul className="divide-y divide-gray-100">
                      {filteredRecipes.map(recipe => <li key={recipe.id} className="p-4">
                          <div className="flex justify-between">
                            <div className="flex-1 cursor-pointer" onClick={() => {
                    setSelectedRecipe(recipe);
                    setIsEditing(false);
                  }}>
                              <div className="flex items-center mb-1">
                                {recipe.mealInfo ? <>
                                    <UtensilsIcon size={16} className="text-red-500 mr-2" />
                                    <h3 className="font-medium text-gray-800">
                                      {recipe.mealInfo.name}{' '}
                                      <span className="text-sm text-gray-500">
                                        (
                                        {getMealTypeLabel(recipe.mealInfo.type)}
                                        )
                                      </span>
                                    </h3>
                                  </> : <h3 className="font-medium text-gray-800">
                                    {recipe.store}
                                  </h3>}
                                {recipe.image && <ImageIcon size={16} className="ml-2 text-gray-400" />}
                              </div>
                              <p className="text-gray-500 text-sm">
                                {new Date(recipe.date).toLocaleDateString()}
                              </p>
                              {!recipe.mealInfo && <p className="text-gray-700 font-medium mt-1">
                                  ${recipe.total.toFixed(2)}
                                </p>}
                              <p className="text-gray-500 text-xs mt-1">
                                {recipe.items.length} item
                                {recipe.items.length !== 1 ? 's' : ''}
                              </p>
                            </div>
                            <div className="flex flex-col space-y-2">
                              <button onClick={() => {
                      setSelectedRecipe(recipe);
                      setIsEditing(true);
                    }} className="p-1.5 rounded-full hover:bg-blue-50 text-blue-600" aria-label="Edit recipe">
                                <EditIcon size={18} />
                              </button>
                              <button onClick={() => deleteRecipe(recipe.id)} className="p-1.5 rounded-full hover:bg-red-50 text-red-500" aria-label="Delete recipe">
                                <TrashIcon size={18} />
                              </button>
                            </div>
                          </div>
                        </li>)}
                    </ul>}
                </div>
              </>}
          </> : selectedRecipe ?
      // Recipe Detail View
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h2 className="font-semibold text-gray-800">
                {isEditing ? selectedRecipe.mealInfo ? 'Edit Meal' : 'Edit Recipe' : selectedRecipe.mealInfo ? 'Meal Details' : 'Recipe Details'}
              </h2>
              <button onClick={() => {
            setSelectedRecipe(null);
            setIsEditing(false);
          }} className="p-1 rounded-full hover:bg-gray-200" aria-label="Close">
                <XIcon size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              {isEditing ?
          // Edit Recipe Form
          <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <label className="block text-gray-700 text-sm font-medium mb-1">
                        Date
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <CalendarIcon size={16} className="text-gray-400" />
                        </div>
                        <input type="date" value={selectedRecipe.date} onChange={e => setSelectedRecipe({
                    ...selectedRecipe,
                    date: e.target.value
                  })} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg" />
                      </div>
                    </div>
                    <div className="w-1/2">
                      <label className="block text-gray-700 text-sm font-medium mb-1">
                        {selectedRecipe.mealInfo ? 'Meal Name' : 'Store'}
                      </label>
                      {selectedRecipe.mealInfo ? <input type="text" value={selectedRecipe.mealInfo.name} onChange={e => handleUpdateMealInfo('name', e.target.value)} className="w-full p-2 border border-gray-200 rounded-lg" placeholder="Meal name" /> : <input type="text" value={selectedRecipe.store} onChange={e => setSelectedRecipe({
                  ...selectedRecipe,
                  store: e.target.value
                })} className="w-full p-2 border border-gray-200 rounded-lg" placeholder="Store name" />}
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      Category
                    </label>
                    <select value={selectedRecipe.folderId || 'uncategorized'} onChange={e => setSelectedRecipe({
                ...selectedRecipe,
                folderId: e.target.value
              })} className="w-full p-2 border border-gray-200 rounded-lg">
                      {folders.map(folder => <option key={folder.id} value={folder.id}>
                          {folder.name}
                        </option>)}
                    </select>
                  </div>

                  {/* Meal Type (only for meals) */}
                  {selectedRecipe.mealInfo && <div>
                      <label className="block text-gray-700 text-sm font-medium mb-1">
                        Meal Type
                      </label>
                      <select value={selectedRecipe.mealInfo.type} onChange={e => handleUpdateMealInfo('type', e.target.value)} className="w-full p-2 border border-gray-200 rounded-lg">
                        <option value="breakfast">Breakfast</option>
                        <option value="lunch">Lunch</option>
                        <option value="dinner">Dinner</option>
                        <option value="snack">Snack</option>
                      </select>
                    </div>}

                  {/* Recipe Image */}
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      {selectedRecipe.mealInfo ? 'Meal Photo' : 'Recipe Image'}{' '}
                      (optional)
                    </label>
                    {!selectedRecipe.image ? <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                        <ImageIcon size={24} className="mx-auto text-gray-400 mb-2" />
                        <p className="text-gray-500 mb-2">
                          Add a photo{' '}
                          {selectedRecipe.mealInfo ? 'of your meal' : 'of your recipe'}
                        </p>
                        <label className="cursor-pointer bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg border border-gray-200 inline-block transition-colors">
                          Upload Image
                          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                        </label>
                      </div> : <div className="relative rounded-xl overflow-hidden h-40">
                        <img src={selectedRecipe.image} alt={selectedRecipe.mealInfo ? 'Meal' : 'Recipe'} className="w-full h-full object-cover" />
                        <button onClick={() => setSelectedRecipe({
                  ...selectedRecipe,
                  image: null
                })} className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white text-red-500" aria-label="Remove image">
                          <XIcon size={20} />
                        </button>
                      </div>}
                  </div>

                  {/* Items List with Searchable Dropdown */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-gray-700 text-sm font-medium">
                        {selectedRecipe.mealInfo ? 'Ingredients' : 'Items'}
                      </label>
                      <button onClick={handleAddRecipeItem} className="text-sm flex items-center text-red-600 hover:text-red-700">
                        <PlusIcon size={16} className="mr-1" />
                        Add {selectedRecipe.mealInfo ? 'Ingredient' : 'Item'}
                      </button>
                    </div>
                    {selectedRecipe.items.map((item: any, index: number) => <div key={index} className="flex gap-1.5 items-center mb-2">
                        {/* Searchable Ingredient Input */}
                        <div className="flex-1 min-w-0 relative" ref={activeItemIndex === index ? ingredientDropdownRef : null}>
                          <div className="relative">
                            <input type="text" value={item.name} onChange={e => {
                      handleUpdateRecipeItem(index, 'name', e.target.value);
                      setItemSearchQuery(e.target.value);
                      setActiveItemIndex(index);
                      setShowIngredientDropdown(true);
                    }} onFocus={() => {
                      setActiveItemIndex(index);
                      setShowIngredientDropdown(true);
                      setItemSearchQuery(item.name);
                    }} placeholder={selectedRecipe.mealInfo ? 'Search ingredient...' : 'Search item...'} className="w-full p-2 pr-8 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                            <SearchIcon size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>

                          {/* Dropdown Menu */}
                          {showIngredientDropdown && activeItemIndex === index && <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                {getFilteredPantryItems(itemSearchQuery).length > 0 ? getFilteredPantryItems(itemSearchQuery).map(pantryItem => <button key={pantryItem.name} type="button" onClick={() => handleSelectIngredient(pantryItem, index)} className="w-full text-left px-3 py-2 hover:bg-red-50 transition-colors text-sm border-b border-gray-100 last:border-b-0">
                                        <div className="font-medium text-gray-800 capitalize">
                                          {pantryItem.name}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                          {pantryItem.quantity}{' '}
                                          {pantryItem.unit} available
                                        </div>
                                      </button>) : <div className="px-3 py-2 text-sm text-gray-500 text-center">
                                    No ingredients found
                                  </div>}
                              </div>}
                        </div>

                        <input type="number" min="1" value={item.quantity} onChange={e => handleUpdateRecipeItem(index, 'quantity', e.target.value)} className="w-14 p-2 text-sm border border-gray-200 rounded-lg" />
                        <input type="text" value={item.unit} onChange={e => handleUpdateRecipeItem(index, 'unit', e.target.value)} placeholder="Unit" className="w-14 p-2 text-sm border border-gray-200 rounded-lg" />
                        {!selectedRecipe.mealInfo && <input type="number" min="0" step="0.01" value={item.price} onChange={e => handleUpdateRecipeItem(index, 'price', e.target.value)} placeholder="$" className="w-16 p-2 text-sm border border-gray-200 rounded-lg" />}
                        <button onClick={() => handleRemoveRecipeItem(index)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 flex-shrink-0">
                          <TrashIcon size={16} />
                        </button>
                      </div>)}
                  </div>

                  {!selectedRecipe.mealInfo && <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="font-medium text-gray-700">Total</span>
                      <span className="text-lg font-bold">
                        ${selectedRecipe.total.toFixed(2)}
                      </span>
                    </div>}

                  <div className="flex gap-2 pt-4">
                    <button onClick={() => {
                setSelectedRecipe(null);
                setIsEditing(false);
              }} className="w-1/2 bg-gray-100 text-gray-700 py-2 rounded-lg">
                      Cancel
                    </button>
                    <button onClick={handleSaveRecipe} className="w-1/2 bg-red-600 text-white py-2 rounded-lg">
                      Save Changes
                    </button>
                  </div>
                </div> :
          // View Recipe Details
          <div className="space-y-4">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-bold text-xl text-gray-800">
                        {selectedRecipe.mealInfo ? selectedRecipe.mealInfo.name : selectedRecipe.store}
                      </h3>
                      {selectedRecipe.mealInfo && <div className="flex items-center text-red-600 mt-1">
                          <UtensilsIcon size={16} className="mr-1" />
                          <span>
                            {getMealTypeLabel(selectedRecipe.mealInfo.type)}
                          </span>
                        </div>}
                      <p className="text-gray-500 mt-1">
                        {new Date(selectedRecipe.date).toLocaleDateString()}
                      </p>
                      <div className="flex items-center mt-1">
                        <FolderIcon size={14} className="text-amber-500 mr-1" />
                        <span className="text-gray-600 text-sm">
                          {folders.find(f => f.id === selectedRecipe.folderId)?.name || 'Uncategorized'}
                        </span>
                      </div>
                    </div>
                    {!selectedRecipe.mealInfo && <div className="text-right">
                        <p className="text-sm text-gray-500">Total</p>
                        <p className="text-xl font-bold text-gray-800">
                          ${selectedRecipe.total.toFixed(2)}
                        </p>
                      </div>}
                  </div>

                  {selectedRecipe.image && <div className="rounded-xl overflow-hidden h-40 my-4">
                      <img src={selectedRecipe.image} alt={selectedRecipe.mealInfo ? 'Meal' : 'Recipe'} className="w-full h-full object-cover" />
                    </div>}

                  <div className="border-t border-b border-gray-100 py-4">
                    <h4 className="font-medium text-gray-700 mb-2">
                      {selectedRecipe.mealInfo ? 'Ingredients' : 'Items'}
                    </h4>
                    <ul className="space-y-2">
                      {selectedRecipe.items.map((item: any, index: number) => <li key={index} className="flex justify-between">
                          <div>
                            <span className="text-gray-800">{item.name}</span>
                            <span className="text-gray-500 text-sm ml-2">
                              ({item.quantity} {item.unit})
                            </span>
                          </div>
                          {!selectedRecipe.mealInfo && <span className="font-medium">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>}
                        </li>)}
                    </ul>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button onClick={() => setIsEditing(true)} className="w-1/2 bg-blue-50 text-blue-600 border border-blue-100 py-2 rounded-lg flex items-center justify-center">
                      <EditIcon size={16} className="mr-1" />
                      Edit {selectedRecipe.mealInfo ? 'Meal' : 'Recipe'}
                    </button>
                    <button onClick={() => handleAddItemsToPantry(selectedRecipe.items)} className="w-1/2 bg-green-50 text-green-600 border border-green-100 py-2 rounded-lg flex items-center justify-center">
                      <PackageIcon size={16} className="mr-1" />
                      Add to Pantry
                    </button>
                  </div>
                </div>}
            </div>
          </div> :
      // Add New Recipe Form
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h2 className="font-semibold text-gray-800">Add New Recipe</h2>
              <button onClick={() => setShowAddRecipe(false)} className="p-1 rounded-full hover:bg-gray-200" aria-label="Close">
                <XIcon size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon size={16} className="text-gray-400" />
                      </div>
                      <input type="date" value={newRecipe.date} onChange={e => setNewRecipe({
                    ...newRecipe,
                    date: e.target.value
                  })} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg" />
                    </div>
                  </div>
                  <div className="w-1/2">
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      Store
                    </label>
                    <input type="text" value={newRecipe.store} onChange={e => setNewRecipe({
                  ...newRecipe,
                  store: e.target.value
                })} className="w-full p-2 border border-gray-200 rounded-lg" placeholder="Store name" />
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-1">
                    Category
                  </label>
                  <select value={newRecipe.folderId || (currentFolder ? currentFolder.id : 'uncategorized')} onChange={e => setNewRecipe({
                ...newRecipe,
                folderId: e.target.value
              })} className="w-full p-2 border border-gray-200 rounded-lg">
                    {folders.map(folder => <option key={folder.id} value={folder.id}>
                        {folder.name}
                      </option>)}
                  </select>
                </div>

                {/* Recipe Image */}
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-1">
                    Recipe Image (optional)
                  </label>
                  {!newRecipe.image ? <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                      <ImageIcon size={24} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-500 mb-2">
                        Add a photo of your recipe
                      </p>
                      <label className="cursor-pointer bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg border border-gray-200 inline-block transition-colors">
                        Upload Image
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div> : <div className="relative rounded-xl overflow-hidden h-40">
                      <img src={newRecipe.image} alt="Recipe" className="w-full h-full object-cover" />
                      <button onClick={() => setNewRecipe({
                  ...newRecipe,
                  image: null
                })} className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white text-red-500" aria-label="Remove image">
                        <XIcon size={20} />
                      </button>
                    </div>}
                </div>

                {/* Items List with Searchable Dropdown */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-gray-700 text-sm font-medium">
                      Items
                    </label>
                    <button onClick={handleAddRecipeItem} className="text-sm flex items-center text-red-600 hover:text-red-700">
                      <PlusIcon size={16} className="mr-1" />
                      Add Item
                    </button>
                  </div>
                  {newRecipe.items.map((item, index) => <div key={index} className="flex gap-1.5 items-center mb-2">
                      {/* Searchable Ingredient Input */}
                      <div className="flex-1 min-w-0 relative" ref={activeItemIndex === index ? ingredientDropdownRef : null}>
                        <div className="relative">
                          <input type="text" value={item.name} onChange={e => {
                      handleUpdateRecipeItem(index, 'name', e.target.value);
                      setItemSearchQuery(e.target.value);
                      setActiveItemIndex(index);
                      setShowIngredientDropdown(true);
                    }} onFocus={() => {
                      setActiveItemIndex(index);
                      setShowIngredientDropdown(true);
                      setItemSearchQuery(item.name);
                    }} placeholder="Search item..." className="w-full p-2 pr-8 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                          <SearchIcon size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>

                        {/* Dropdown Menu */}
                        {showIngredientDropdown && activeItemIndex === index && <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                              {getFilteredPantryItems(itemSearchQuery).length > 0 ? getFilteredPantryItems(itemSearchQuery).map(pantryItem => <button key={pantryItem.name} type="button" onClick={() => handleSelectIngredient(pantryItem, index)} className="w-full text-left px-3 py-2 hover:bg-red-50 transition-colors text-sm border-b border-gray-100 last:border-b-0">
                                      <div className="font-medium text-gray-800 capitalize">
                                        {pantryItem.name}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {pantryItem.quantity} {pantryItem.unit}{' '}
                                        available
                                      </div>
                                    </button>) : <div className="px-3 py-2 text-sm text-gray-500 text-center">
                                  No ingredients found
                                </div>}
                            </div>}
                      </div>

                      <input type="number" min="1" value={item.quantity} onChange={e => handleUpdateRecipeItem(index, 'quantity', e.target.value)} className="w-14 p-2 text-sm border border-gray-200 rounded-lg" />
                      <input type="text" value={item.unit} onChange={e => handleUpdateRecipeItem(index, 'unit', e.target.value)} placeholder="Unit" className="w-14 p-2 text-sm border border-gray-200 rounded-lg" />
                      <input type="number" min="0" step="0.01" value={item.price} onChange={e => handleUpdateRecipeItem(index, 'price', e.target.value)} placeholder="$" className="w-16 p-2 text-sm border border-gray-200 rounded-lg" />
                      <button onClick={() => handleRemoveRecipeItem(index)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 flex-shrink-0">
                        <TrashIcon size={16} />
                      </button>
                    </div>)}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="font-medium text-gray-700">Total</span>
                  <span className="text-lg font-bold">
                    ${newRecipe.total.toFixed(2)}
                  </span>
                </div>

                <div className="flex gap-2 pt-4">
                  <button onClick={() => setShowAddRecipe(false)} className="w-1/2 bg-gray-100 text-gray-700 py-2 rounded-lg">
                    Cancel
                  </button>
                  <button onClick={handleSaveRecipe} disabled={!newRecipe.store.trim() || newRecipe.items.every(item => !item.name.trim())} className={`w-1/2 ${newRecipe.store.trim() && !newRecipe.items.every(item => !item.name.trim()) ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'} py-2 rounded-lg`}>
                    Save Recipe
                  </button>
                </div>
              </div>
            </div>
          </div>}
      </main>

      {/* Add Folder Modal */}
      {showAddFolder && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-medium text-gray-800">Create New Category</h3>
              <button onClick={() => setShowAddFolder(false)} className="p-1 rounded-full hover:bg-gray-100">
                <XIcon size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label htmlFor="folder-name" className="block text-gray-700 mb-2">
                  Category Name
                </label>
                <input type="text" id="folder-name" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} placeholder="Enter category name" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowAddFolder(false)} className="w-1/2 bg-gray-100 text-gray-700 py-2 rounded-lg">
                  Cancel
                </button>
                <button onClick={handleCreateFolder} disabled={!newFolderName.trim()} className={`w-1/2 ${newFolderName.trim() ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'} py-2 rounded-lg`}>
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>}

      {/* Edit Folder Modal */}
      {editingFolder && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-medium text-gray-800">Rename Category</h3>
              <button onClick={() => setEditingFolder(null)} className="p-1 rounded-full hover:bg-gray-100">
                <XIcon size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label htmlFor="folder-name-edit" className="block text-gray-700 mb-2">
                  Category Name
                </label>
                <input type="text" id="folder-name-edit" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} placeholder="Enter category name" className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setEditingFolder(null)} className="w-1/2 bg-gray-100 text-gray-700 py-2 rounded-lg">
                  Cancel
                </button>
                <button onClick={handleUpdateFolder} disabled={!newFolderName.trim()} className={`w-1/2 ${newFolderName.trim() ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'} py-2 rounded-lg`}>
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>}

      {/* Delete Folder Confirmation Modal */}
      {showDeleteFolderConfirmation && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
            <div className="p-6">
              <div className="flex items-center text-red-600 mb-4">
                <AlertCircleIcon size={24} className="mr-2" />
                <h3 className="text-lg font-medium">Delete Category</h3>
              </div>
              <p className="text-gray-600 mb-2">
                Are you sure you want to delete "{folderToDelete?.name}"?
              </p>
              <p className="text-gray-500 text-sm mb-6">
                All recipes in this category will be moved to "Uncategorized".
              </p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowDeleteFolderConfirmation(false)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
                  Cancel
                </button>
                <button onClick={handleDeleteFolder} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}