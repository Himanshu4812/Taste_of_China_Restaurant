import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

type MenuItem = {
  name: string;
  price: string;
  tag?: string;
  desc?: string;
};

type MenuSection = {
  sectionTitle: string;
  items: MenuItem[];
};

type MenuData = {
  [category: string]: MenuSection[];
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Soups');
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<MenuData | null>(null);

  const categories = [
    'Soups', 
    'Dim Sums & Sushi', 
    'Starters', 
    'Noodles & Rice', 
    'Main Course', 
    'Desserts', 
    'Beverages'
  ];

  // Static data moved outside to simulate a database response
  const staticMenuData: MenuData = {
    'Soups': [
      {
        sectionTitle: '🟢 Vegetarian',
        items: [
          { name: 'Veg Sweet Corn Soup', price: '₹135', tag: 'Veg' },
          { name: 'Veg Hot and Sour Soup', price: '₹135', tag: 'Veg' },
          { name: 'Veg Lemon Coriander Soup', price: '₹135', tag: 'Veg' },
          { name: 'Veg Burnt Garlic Clear Soup', price: '₹135', tag: 'Veg' },
          { name: 'Veg Manchow Soup', price: '₹145', tag: 'Veg' },
          { name: 'Golden Corn Coriander Soup', price: '₹145', tag: 'Veg' },
          { name: 'Veg Eight Treasure Soup', price: '₹145', tag: 'Veg' },
        ]
      },
      {
        sectionTitle: '🍗 Non-Vegetarian (Chicken)',
        items: [
          { name: 'Chicken Sweet Corn Soup', price: '₹170', tag: 'Non-Veg' },
          { name: 'Chicken Hot n Sour Soup', price: '₹170', tag: 'Non-Veg' },
          { name: 'Chicken Lemon Coriander Soup', price: '₹170', tag: 'Non-Veg' },
          { name: 'Chicken Burnt Garlic Clear Soup', price: '₹170', tag: 'Non-Veg' },
          { name: 'Chicken and Vegetable Clear Soup', price: '₹170', tag: 'Non-Veg' },
          { name: 'Chicken Manchow Soup', price: '₹180', tag: 'Non-Veg' },
          { name: 'Chicken Golden Corn Coriander Soup', price: '₹180', tag: 'Non-Veg' },
          { name: 'Chicken Eight Treasure Soup', price: '₹180', tag: 'Non-Veg' },
          { name: 'Classic Minced Chicken Soup', price: '₹180', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🦐 Seafood Soups',
        items: [
          { name: 'Seafood Sweet Corn Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Manchow Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Hot n Sour Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Lemon Coriander Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Eight Treasure Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Golden Corn Coriander Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Seafood Burnt Garlic Clear Soup', price: '₹195', tag: 'Seafood' },
          { name: 'Shangsi Crab Meat Soup', price: '₹215', tag: 'Seafood' },
        ]
      }
    ],
    'Dim Sums & Sushi': [
      {
        sectionTitle: '🥟 Steamed Dim Sums (6 pcs)',
        items: [
          { name: 'Veg & Paneer Momo', price: '₹145', tag: 'Veg' },
          { name: 'Cheese & Corn Momo', price: '₹155', tag: 'Veg' },
          { name: 'Chicken Momo', price: '₹160', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🥟 Fried & Pan Fried Dim Sums',
        items: [
          { name: 'Veg & Paneer Fried Momo', price: '₹155', tag: 'Veg' },
          { name: 'Chicken Fried Momo', price: '₹170', tag: 'Non-Veg' },
          { name: 'Schezwan Pan Fried Veg & Paneer', price: '₹185', tag: 'Veg' },
          { name: 'Schezwan Pan Fried Chicken', price: '₹195', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🍣 Sushi',
        items: [
          { name: 'Vegetable Sushi', price: '₹220', tag: 'Veg' },
          { name: 'Chicken Sushi', price: '₹275', tag: 'Non-Veg' },
          { name: 'Fish Sushi', price: '₹300', tag: 'Seafood' },
          { name: 'Prawn Sushi', price: '₹330', tag: 'Seafood' },
        ]
      }
    ],
    'Starters': [
      {
        sectionTitle: '🟢 Vegetarian Starters',
        items: [
          { name: 'Schezwan Chilli Baby Corn', price: '₹175 / ₹250', tag: 'Veg' },
          { name: 'Crispy Corn Chilli Pepper', price: '₹175 / ₹250', tag: 'Veg' },
          { name: 'Konjee Crispy Mushroom', price: '₹180 / ₹260', tag: 'Veg' },
          { name: 'Mushroom (Choice Dry)', price: '₹180 / ₹260', tag: 'Veg' },
          { name: 'Paneer (Choice Dry)', price: '₹180 / ₹260', tag: 'Veg' },
          { name: 'Vegetable Manchurian Dry', price: '₹150 / ₹225', tag: 'Veg' },
          { name: 'Vegetable Salt & Pepper', price: '₹175 / ₹250', tag: 'Veg' },
        ]
      },
      {
        sectionTitle: '🍗 Poultry Starters',
        items: [
          { name: 'Chilli Chicken Dry', price: '₹180 / ₹270', tag: 'Non-Veg' },
          { name: 'Chicken Schezwan Dry', price: '₹180 / ₹270', tag: 'Non-Veg' },
          { name: 'Chicken Manchurian Dry', price: '₹180 / ₹270', tag: 'Non-Veg' },
          { name: 'Barbeque Chicken', price: '₹190 / ₹295', tag: 'Non-Veg' },
          { name: 'Chicken Tai-Pai', price: '₹190 / ₹295', tag: 'Non-Veg' },
          { name: 'Sweet & Spicy Chicken', price: '₹190 / ₹295', tag: 'Non-Veg' },
          { name: 'Chilli Garlic Chicken Dry', price: '₹190 / ₹295', tag: 'Non-Veg' },
          { name: 'Chicken Hunan Dry', price: '₹190 / ₹295', tag: 'Non-Veg' },
          { name: 'Crispy Fried Chicken Finger', price: '₹370', tag: 'Non-Veg' },
          { name: 'Pan Fried Favourite Chicken', price: '₹395', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🦐 Seafood Starters',
        items: [
          { name: 'Crispy Crunchy Prawn', price: '₹330 / ₹535', tag: 'Seafood' },
          { name: 'Prawn Cashewnut Dry', price: '₹320 / ₹505', tag: 'Seafood' },
          { name: 'Prawn (Choice Dry)', price: '₹320 / ₹505', tag: 'Seafood' },
          { name: 'Prawn Tempura', price: '₹520', tag: 'Seafood' },
          { name: 'Butter Fly Prawn', price: '₹535', tag: 'Seafood' },
          { name: 'Prawn Tobanjan', price: '₹535', tag: 'Seafood' },
          { name: 'Thai Garlic Prawn', price: '₹560', tag: 'Seafood' },
          { name: 'Fish Finger with Tartar Sauce', price: '₹410', tag: 'Seafood' },
          { name: 'Fish Pop Corn', price: '₹410', tag: 'Seafood' },
          { name: 'Pan Fried Chilly Fish', price: '₹450', tag: 'Seafood' },
          { name: 'Crispy Fish Golden Ginger', price: '₹275 / ₹450', tag: 'Seafood' },
          { name: 'Crispy Fish Dry (Hot Garlic etc.)', price: '₹275 / ₹450', tag: 'Seafood' },
        ]
      }
    ],
    'Noodles & Rice': [
      {
        sectionTitle: '🍜 Veg Noodles',
        items: [
          { name: 'Hakka Noodles Veg', price: '₹160 / ₹210', tag: 'Veg' },
          { name: 'Mushroom Noodles', price: '₹170 / ₹240', tag: 'Veg' },
          { name: 'Paneer Noodles', price: '₹170 / ₹240', tag: 'Veg' },
          { name: 'Veg Mix Noodles', price: '₹195 / ₹250', tag: 'Veg' },
          { name: 'Taste of China Special Veg', price: '₹230 / ₹300', tag: 'Veg' },
          { name: 'Schezwan Veg Noodles', price: '₹175 / ₹245', tag: 'Veg' },
          { name: 'E-Fu Noodles Veg', price: '₹220 / ₹280', tag: 'Veg' },
        ]
      },
      {
        sectionTitle: '🍜 Non-Veg Noodles',
        items: [
          { name: 'Egg Noodles', price: '₹170 / ₹240', tag: 'Non-Veg' },
          { name: 'Egg & Chicken', price: '₹195 / ₹280', tag: 'Non-Veg' },
          { name: 'Egg & Prawn', price: '₹210 / ₹275', tag: 'Seafood' },
          { name: 'Mix Noodles', price: '₹215 / ₹280', tag: 'Non-Veg' },
          { name: 'Schezwan Egg Noodles', price: '₹195 / ₹265', tag: 'Non-Veg' },
          { name: 'Schezwan Egg & Chicken', price: '₹210 / ₹275', tag: 'Non-Veg' },
          { name: 'Schezwan Mix', price: '₹240 / ₹300', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🍚 Fried Rice',
        items: [
          { name: 'Steamed Rice', price: '₹150', tag: 'Veg' },
          { name: 'Veg Fried Rice', price: '₹160 / ₹210', tag: 'Veg' },
          { name: 'Veg Mushroom Fried Rice', price: '₹170 / ₹240', tag: 'Veg' },
          { name: 'Paneer Fried Rice', price: '₹170 / ₹240', tag: 'Veg' },
          { name: 'Veg Mix Fried Rice', price: '₹195 / ₹250', tag: 'Veg' },
          { name: 'Ginger Capsicum Fried Rice', price: '₹195 / ₹250', tag: 'Veg' },
          { name: 'Chinese Olive Corn Fried Rice', price: '₹195 / ₹250', tag: 'Veg' },
          { name: 'Burnt Garlic Fried Rice', price: '₹170 / ₹240', tag: 'Veg' },
          { name: 'Pineapple Fried Rice', price: '₹195 / ₹250', tag: 'Veg' },
          { name: 'Schezwan Veg Fried Rice', price: '₹175 / ₹245', tag: 'Veg' },
          { name: 'Moon Fan Fried Rice', price: '₹220 / ₹285', tag: 'Veg' },
        ]
      }
    ],
    'Main Course': [
      {
        sectionTitle: '🍗 Poultry Main Course',
        items: [
          { name: 'Chilli Chicken in Sauce', price: '₹200 / ₹300', tag: 'Non-Veg' },
          { name: 'Garlic Chicken (White Sauce)', price: '₹200 / ₹300', tag: 'Non-Veg' },
          { name: 'Chicken Manchurian', price: '₹200 / ₹300', tag: 'Non-Veg' },
          { name: 'Chicken Schezwan', price: '₹200 / ₹300', tag: 'Non-Veg' },
          { name: 'Chicken Peri Peri', price: '₹210 / ₹330', tag: 'Non-Veg' },
          { name: 'Chicken Hoekings', price: '₹210 / ₹330', tag: 'Non-Veg' },
          { name: 'Chilly Garlic Chicken with Pepper', price: '₹210 / ₹330', tag: 'Non-Veg' },
          { name: 'Kung Pao Chicken', price: '₹210 / ₹330', tag: 'Non-Veg' },
          { name: 'Crispy Chicken Lemon Sauce', price: '₹210 / ₹330', tag: 'Non-Veg' },
          { name: 'Chicken Mandarin', price: '₹340', tag: 'Non-Veg' },
          { name: 'Chicken Lollipop in Sauce', price: '₹220 / ₹340', tag: 'Non-Veg' },
          { name: 'Tsinghoi Chicken', price: '₹240 / ₹360', tag: 'Non-Veg' },
          { name: 'Devil’s Chicken', price: '₹240 / ₹360', tag: 'Non-Veg' },
        ]
      },
      {
        sectionTitle: '🐟 Seafood Main Course',
        items: [
          { name: 'Lobster (Choice of Sauce)', price: 'As per size', tag: 'Seafood' },
          { name: 'Whole Crab (Choice Sauce)', price: '₹725', tag: 'Seafood' },
          { name: 'Pomfret (Choice Sauce)', price: '₹550', tag: 'Seafood' },
          { name: 'Butter Garlic Fish', price: '₹260 / ₹385', tag: 'Seafood' },
          { name: 'Fish (Choice Sauce)', price: '₹260 / ₹385', tag: 'Seafood' },
        ]
      }
    ],
    'Desserts': [
      {
        sectionTitle: '🍨 Sweet Treats',
        items: [
          { name: 'Darsaan with Ice Cream', price: '₹245', tag: 'Veg' },
          { name: 'Fried Ice Cream', price: '₹150', tag: 'Veg' },
          { name: 'Taste of China Sundae', price: '₹220', tag: 'Veg' },
          { name: 'Caramel Custard', price: '₹60', tag: 'Veg' },
          { name: 'Tutti Frutty', price: '₹160', tag: 'Veg' },
          { name: 'Kulfi', price: '₹65', tag: 'Veg' },
          { name: 'Ice Cream (2 Scoops)', price: '₹90 - ₹110', tag: 'Veg' },
          { name: 'Sizzling Brownie', price: '₹220', tag: 'Veg' },
          { name: 'Gulab Jamun', price: '₹90', tag: 'Veg' },
          { name: 'Gulab Jamun with Ice Cream', price: '₹140', tag: 'Veg' },
          { name: 'Coconut Delight', price: '₹180', tag: 'Veg' },
        ]
      },
      {
        sectionTitle: '🍨 Premium Sundaes',
        items: [
          { name: 'Triple Scoop Sundae', price: '₹349', tag: 'Veg' },
          { name: 'Classic Sundae', price: '₹349', tag: 'Veg' },
          { name: 'Choco Blast Sundae', price: '₹259', tag: 'Veg' },
          { name: 'Oreo Sundae', price: '₹259', tag: 'Veg' },
          { name: 'Tutti Fruity Sundae', price: '₹259', tag: 'Veg' },
        ]
      }
    ],
    'Beverages': [
      {
        sectionTitle: '🍹 Refreshing Mocktails',
        items: [
          { name: 'Classic Virgin Mojito', price: '₹160', tag: 'Cold' },
          { name: 'Orange Mint Mojito', price: '₹180', tag: 'Cold' },
          { name: 'Chilli Guava', price: '₹170', tag: 'Cold' },
          { name: 'Electric Blue Fizz', price: '₹170', tag: 'Cold' },
          { name: 'Lychee Ginger Cooler', price: '₹180', tag: 'Cold' },
          { name: 'Cranberry Lime Mint Kiss', price: '₹190', tag: 'Cold' },
          { name: 'Kala Khatta', price: '₹160', tag: 'Cold' },
          { name: 'Virgin Pina Colada', price: '₹180', tag: 'Cold' },
          { name: 'Mouthful of Sky', price: '₹180', tag: 'Cold' },
          { name: 'Pink Heaven', price: '₹180', tag: 'Cold' },
          { name: 'Cinnamon White Forest', price: '₹180', tag: 'Cold' },
          { name: 'Apple Mind Eraser', price: '₹180', tag: 'Cold' },
          { name: 'Taste of China Delight', price: '₹200', tag: 'Signature' },
        ]
      }
    ]
  };

  useEffect(() => {
    // Simulate fetching data from an external database like Supabase
    const fetchMenuData = async () => {
      setIsLoading(true);
      try {
        // Simulated network delay (e.g., fetching from Supabase)
        await new Promise(resolve => setTimeout(resolve, 800));
        setData(staticMenuData);
      } catch (error) {
        console.error("Failed to fetch menu data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  const getTagColor = (tag?: string) => {
    switch(tag) {
      case 'Veg': return 'text-green-400 border-green-900 bg-green-900/20';
      case 'Non-Veg': return 'text-red-400 border-red-900 bg-red-900/20';
      case 'Seafood': return 'text-blue-400 border-blue-900 bg-blue-900/20';
      case 'Signature': return 'text-chinese-gold border-chinese-gold/50 bg-chinese-gold/10';
      default: return 'text-gray-300 border-gray-700 bg-black/50';
    }
  };

  return (
    <div className="pt-24 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-serif text-chinese-gold mb-4">Our Menu</h1>
          <p className="text-gray-400">Explore our wide variety of authentic Chinese delicacies.</p>
          <p className="text-sm text-gray-500 mt-2 italic">* Prices with two values represent Small / Regular portions respectively.</p>
        </div>

        {/* Category Navigation - Made horizontally scrollable for better mobile UX */}
        <div className="flex overflow-x-auto pb-4 mb-8 hide-scrollbar md:flex-wrap md:justify-center gap-3 snap-x">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium text-sm md:text-base transition-all whitespace-nowrap snap-start shrink-0 ${
                activeCategory === cat 
                  ? 'bg-chinese-red text-white shadow-lg shadow-chinese-red/30' 
                  : 'bg-chinese-gray text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid with Loading State */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <Loader2 className="h-10 w-10 text-chinese-red animate-spin mb-4" />
              <p className="text-gray-400">Loading authentic flavors...</p>
            </motion.div>
          ) : (
            data && (
              <motion.div 
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {data[activeCategory]?.map((section, sIdx) => (
                  <div key={sIdx} className="mb-12">
                    <h2 className="text-2xl font-serif text-chinese-red mb-6 border-b border-gray-800 pb-2">
                      {section.sectionTitle}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {section.items.map((item, idx) => (
                        <div key={idx} className="bg-chinese-gray p-5 rounded-xl border border-gray-800 hover:border-chinese-gold/50 transition-colors flex flex-col justify-between group">
                          <div>
                            <div className="flex justify-between items-start mb-2 gap-4">
                              <h3 className="text-lg font-serif text-white leading-tight group-hover:text-chinese-gold transition-colors">{item.name}</h3>
                              <span className="text-chinese-gold font-bold whitespace-nowrap">{item.price}</span>
                            </div>
                            {item.desc && <p className="text-gray-400 text-sm mb-4">{item.desc}</p>}
                          </div>
                          {item.tag && (
                            <div className="mt-4">
                              <span className={`inline-block px-3 py-1 text-xs rounded-full border ${getTagColor(item.tag)}`}>
                                {item.tag}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )
          )}
        </AnimatePresence>

        <div className="mt-16 text-center bg-chinese-red/10 border border-chinese-red/20 rounded-2xl p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-serif text-white mb-2">All-You-Can-Eat Buffet</h3>
          <p className="text-gray-300 mb-6">Join us every Sunday for our special buffet featuring over 30 items!</p>
          <button className="bg-chinese-red hover:bg-chinese-darkred text-white px-8 py-3 rounded-full font-medium transition-colors">
            Reserve a Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
