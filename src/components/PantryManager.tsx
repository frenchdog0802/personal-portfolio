import React, { useState } from 'react';
import { ArrowLeftIcon, PlusIcon, MinusIcon, TrashIcon, SearchIcon, CalendarIcon, PackageIcon, ShoppingCartIcon, CheckIcon } from 'lucide-react';
import { usePantry } from '../contexts/PantryContext';
interface PantryManagerProps {
  onBack: () => void;
  onShoppingList: () => void;
}
export function PantryManager({
  onBack,
  onShoppingList
}: PantryManagerProps) {
  const {
    pantryItems,
    updatePantryItems
  } = usePantry();
  const [searchQuery, setSearchQuery] = useState('');
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: 1,
    unit: '',
    expiryDate: ''
  });
  const [isAddingItem, setIsAddingItem] = useState(false);
  // Filter pantry items based on search query
  const filteredItems = pantryItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const handleUpdateQuantity = (itemName: string, amount: number) => {
    const updatedItems = pantryItems.map(item => {
      if (item.name === itemName) {
        const newQuantity = Math.max(0, item.quantity + amount);
        return {
          ...item,
          quantity: newQuantity
        };
      }
      return item;
    });
    updatePantryItems(updatedItems);
  };
  const handleRemoveItem = (itemName: string) => {
    const updatedItems = pantryItems.filter(item => item.name !== itemName);
    updatePantryItems(updatedItems);
  };
  const handleAddItem = () => {
    if (!newItem.name.trim()) return;
    // Check if item already exists in pantry
    const existingItem = pantryItems.find(item => item.name.toLowerCase() === newItem.name.toLowerCase());
    if (existingItem) {
      // Update quantity if item exists
      const updatedItems = pantryItems.map(item => {
        if (item.name.toLowerCase() === newItem.name.toLowerCase()) {
          return {
            ...item,
            quantity: item.quantity + newItem.quantity,
            expiryDate: newItem.expiryDate || item.expiryDate
          };
        }
        return item;
      });
      updatePantryItems(updatedItems);
    } else {
      // Add new item
      updatePantryItems([...pantryItems, newItem]);
    }
    // Reset form
    setNewItem({
      name: '',
      quantity: 1,
      unit: '',
      expiryDate: ''
    });
    setIsAddingItem(false);
  };
  return <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <button onClick={onBack} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="Go back">
            <ArrowLeftIcon size={20} />
          </button>
          <h1 className="text-lg font-bold">Kitchen Inventory</h1>
          <button onClick={onShoppingList} className="p-2 rounded-full hover:bg-white/20 transition-colors active:bg-white/30" aria-label="View Shopping List">
            <ShoppingCartIcon size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 pb-20">
        {/* Search Bar */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon size={16} className="text-gray-400" />
          </div>
          <input type="text" placeholder="Search ingredients..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" />
        </div>

        {/* Add New Item Button */}
        {!isAddingItem ? <button onClick={() => setIsAddingItem(true)} className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium py-2.5 px-4 rounded-xl mb-4 shadow-sm transition-colors">
            <PlusIcon size={18} />
            <span className="text-sm">Add New Item</span>
          </button> : <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-4">
            <h3 className="font-medium text-gray-700 mb-3 text-sm">
              Add New Item
            </h3>
            <div className="space-y-3">
              <input type="text" placeholder="Item name" value={newItem.name} onChange={e => setNewItem({
            ...newItem,
            name: e.target.value
          })} className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
              <div className="flex gap-2">
                <input type="number" min="1" value={newItem.quantity} onChange={e => setNewItem({
              ...newItem,
              quantity: parseInt(e.target.value) || 1
            })} className="w-1/3 p-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
                <input type="text" placeholder="Unit (g, ml, etc.)" value={newItem.unit} onChange={e => setNewItem({
              ...newItem,
              unit: e.target.value
            })} className="w-2/3 p-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CalendarIcon size={14} className="text-gray-400" />
                </div>
                <input type="date" placeholder="Expiry date (optional)" value={newItem.expiryDate} onChange={e => setNewItem({
              ...newItem,
              expiryDate: e.target.value
            })} className="w-full p-2 pl-9 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" />
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsAddingItem(false)} className="w-1/2 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 active:bg-gray-300 transition-colors">
                  Cancel
                </button>
                <button onClick={handleAddItem} className="w-1/2 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 active:bg-red-800 transition-colors">
                  Add Item
                </button>
              </div>
            </div>
          </div>}

        {/* Status Legend */}
        <div className="bg-white rounded-xl p-3 mb-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="text-gray-600 font-medium">Planned</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span className="text-gray-600 font-medium">To Buy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-gray-600 font-medium">Pantry</span>
            </div>
          </div>
        </div>

        {/* Inventory Items - Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {filteredItems.length === 0 ? <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
              <PackageIcon size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="text-gray-500 text-sm">No items found</p>
              {searchQuery && <p className="text-gray-400 text-xs mt-1">
                  Try a different search term
                </p>}
            </div> : filteredItems.map(item => <div key={item.name} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Item Header */}
                <div className="p-4 pb-3">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 capitalize truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.unit}
                      </p>
                      {item.expiryDate && <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                          <CalendarIcon size={12} />
                          Expires:{' '}
                          {new Date(item.expiryDate).toLocaleDateString()}
                        </p>}
                    </div>
                    <button onClick={() => handleRemoveItem(item.name)} className="p-2 rounded-lg hover:bg-red-50 active:bg-red-100 text-red-500 transition-colors -mr-2" aria-label="Remove item">
                      <TrashIcon size={16} />
                    </button>
                  </div>

                  {/* Status Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-blue-50 rounded-lg p-2 text-center border border-blue-100">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        <span className="text-xs font-medium text-blue-700">
                          Planned
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-blue-900">
                        0
                      </span>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-2 text-center border border-amber-100">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                        <span className="text-xs font-medium text-amber-700">
                          To Buy
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-amber-900">
                        0
                      </span>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2 text-center border border-green-100">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-xs font-medium text-green-700">
                          Pantry
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-green-900">
                        {item.quantity}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-center gap-3 pt-2 border-t border-gray-100">
                    <button onClick={() => handleUpdateQuantity(item.name, -1)} className="p-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors" aria-label="Decrease quantity">
                      <MinusIcon size={18} className="text-gray-700" />
                    </button>
                    <div className="text-center min-w-[60px]">
                      <div className="text-2xl font-bold text-gray-800">
                        {item.quantity}
                      </div>
                      <div className="text-xs text-gray-500">{item.unit}</div>
                    </div>
                    <button onClick={() => handleUpdateQuantity(item.name, 1)} className="p-2.5 rounded-lg bg-red-500 hover:bg-red-600 active:bg-red-700 transition-colors" aria-label="Increase quantity">
                      <PlusIcon size={18} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>)}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-800">Current Inventory</h2>
          </div>

          {filteredItems.length === 0 ? <div className="p-6 text-center">
              <p className="text-gray-500">No items found</p>
              {searchQuery && <p className="text-gray-400 text-sm mt-1">
                  Try a different search term
                </p>}
            </div> : <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Ingredient
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">
                      <div className="flex items-center justify-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span>Planned</span>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">
                      <div className="flex items-center justify-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        <span>To Buy</span>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">
                      <div className="flex items-center justify-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span>Pantry</span>
                      </div>
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredItems.map(item => <tr key={item.name} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <div>
                          <h3 className="font-medium text-gray-800 capitalize">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-500">{item.unit}</p>
                          {item.expiryDate && <p className="text-xs text-gray-400 mt-1">
                              Expires:{' '}
                              {new Date(item.expiryDate).toLocaleDateString()}
                            </p>}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-sm font-medium text-gray-700">
                          0
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-sm font-medium text-gray-700">
                          0
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="text-sm font-semibold text-green-600">
                          {item.quantity}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center space-x-1">
                          <button onClick={() => handleUpdateQuantity(item.name, -1)} className="p-1.5 rounded-full hover:bg-gray-100 transition-colors" aria-label="Decrease quantity">
                            <MinusIcon size={16} className="text-gray-600" />
                          </button>
                          <button onClick={() => handleUpdateQuantity(item.name, 1)} className="p-1.5 rounded-full hover:bg-gray-100 transition-colors" aria-label="Increase quantity">
                            <PlusIcon size={16} className="text-gray-600" />
                          </button>
                          <button onClick={() => handleRemoveItem(item.name)} className="p-1.5 rounded-full hover:bg-red-50 text-red-500 transition-colors" aria-label="Remove item">
                            <TrashIcon size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>}
        </div>
      </main>
    </div>;
}