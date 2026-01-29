export const recipes = [{
  id: 1,
  name: "Spaghetti Aglio e Olio",
  image: "https://images.unsplash.com/photo-1589227365533-cee630bd59bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  cookTime: 20,
  difficulty: "Easy",
  ingredients: [{
    name: "spaghetti",
    quantity: 200,
    unit: "g"
  }, {
    name: "garlic",
    quantity: 4,
    unit: "cloves"
  }, {
    name: "olive oil",
    quantity: 60,
    unit: "ml"
  }, {
    name: "red pepper flakes",
    quantity: 1,
    unit: "tsp"
  }, {
    name: "parsley",
    quantity: 2,
    unit: "tbsp"
  }],
  instructions: ["Bring a large pot of salted water to a boil and cook spaghetti according to package directions until al dente.", "While pasta cooks, slice garlic thinly and heat olive oil in a large skillet over medium heat.", "Add garlic to the oil and cook until golden, about 2 minutes. Add red pepper flakes.", "Drain pasta, reserving 1/4 cup of pasta water.", "Add pasta to the skillet along with the reserved pasta water and toss to coat.", "Sprinkle with chopped parsley and serve immediately."],
  swaps: [{
    original: "parsley",
    alternative: "basil or cilantro"
  }, {
    original: "red pepper flakes",
    alternative: "black pepper"
  }]
}, {
  id: 2,
  name: "Simple Veggie Omelet",
  image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  cookTime: 15,
  difficulty: "Easy",
  ingredients: [{
    name: "eggs",
    quantity: 3,
    unit: ""
  }, {
    name: "bell pepper",
    quantity: 1 / 2,
    unit: ""
  }, {
    name: "onion",
    quantity: 1 / 4,
    unit: ""
  }, {
    name: "cheese",
    quantity: 30,
    unit: "g"
  }, {
    name: "salt",
    quantity: 1 / 4,
    unit: "tsp"
  }, {
    name: "black pepper",
    quantity: 1 / 8,
    unit: "tsp"
  }],
  instructions: ["Dice bell pepper and onion into small pieces.", "Whisk eggs in a bowl and season with salt and pepper.", "Heat a non-stick skillet over medium heat and add a small amount of oil or butter.", "Add vegetables and cook for 2 minutes until slightly softened.", "Pour egg mixture over vegetables and cook until edges begin to set.", "Sprinkle cheese over half the omelet, then fold the other half over the cheese.", "Cook for another minute until cheese melts and serve hot."],
  swaps: [{
    original: "bell pepper",
    alternative: "tomatoes or spinach"
  }, {
    original: "cheese",
    alternative: "nutritional yeast (for dairy-free)"
  }]
}, {
  id: 3,
  name: "Quick Avocado Toast",
  image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  cookTime: 10,
  difficulty: "Easy",
  ingredients: [{
    name: "bread",
    quantity: 2,
    unit: "slices"
  }, {
    name: "avocado",
    quantity: 1,
    unit: ""
  }, {
    name: "lemon",
    quantity: 1 / 2,
    unit: ""
  }, {
    name: "salt",
    quantity: 1 / 4,
    unit: "tsp"
  }, {
    name: "red pepper flakes",
    quantity: 1 / 4,
    unit: "tsp"
  }],
  instructions: ["Toast the bread slices until golden brown.", "Cut the avocado in half, remove the pit, and scoop the flesh into a bowl.", "Mash the avocado with a fork and squeeze in lemon juice.", "Season with salt and red pepper flakes.", "Spread the avocado mixture onto the toast slices.", "Optional: top with additional ingredients like sliced tomatoes or eggs."],
  swaps: [{
    original: "lemon",
    alternative: "lime juice"
  }, {
    original: "red pepper flakes",
    alternative: "everything bagel seasoning"
  }]
}, {
  id: 4,
  name: "Simple Chicken Stir-Fry",
  image: "https://images.unsplash.com/photo-1603356033288-acfcb54801e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  cookTime: 25,
  difficulty: "Medium",
  ingredients: [{
    name: "chicken breast",
    quantity: 300,
    unit: "g"
  }, {
    name: "bell pepper",
    quantity: 1,
    unit: ""
  }, {
    name: "broccoli",
    quantity: 1,
    unit: "cup"
  }, {
    name: "soy sauce",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "garlic",
    quantity: 2,
    unit: "cloves"
  }, {
    name: "ginger",
    quantity: 1,
    unit: "tsp"
  }, {
    name: "rice",
    quantity: 1,
    unit: "cup"
  }],
  instructions: ["Cook rice according to package instructions.", "Cut chicken breast into bite-sized pieces.", "Chop bell pepper and cut broccoli into florets.", "Heat oil in a wok or large skillet over high heat.", "Add chicken and cook until no longer pink, about 5 minutes.", "Add vegetables, garlic, and ginger and stir-fry for 3-4 minutes.", "Pour in soy sauce and cook for another 2 minutes.", "Serve hot over cooked rice."],
  swaps: [{
    original: "chicken breast",
    alternative: "tofu or beef strips"
  }, {
    original: "soy sauce",
    alternative: "tamari or coconut aminos"
  }]
}, {
  id: 5,
  name: "Classic Tuna Salad",
  image: "https://images.unsplash.com/photo-1546069901-5ec6a79120b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  cookTime: 10,
  difficulty: "Easy",
  ingredients: [{
    name: "canned tuna",
    quantity: 1,
    unit: "can"
  }, {
    name: "mayonnaise",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "celery",
    quantity: 1,
    unit: "stalk"
  }, {
    name: "onion",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "lemon juice",
    quantity: 1,
    unit: "tsp"
  }, {
    name: "salt",
    quantity: 1 / 4,
    unit: "tsp"
  }, {
    name: "black pepper",
    quantity: 1 / 8,
    unit: "tsp"
  }],
  instructions: ["Drain the canned tuna and place in a bowl.", "Finely chop the celery and onion.", "Add celery, onion, mayonnaise, and lemon juice to the tuna.", "Season with salt and pepper.", "Mix well until combined.", "Serve on bread as a sandwich, with crackers, or over a bed of lettuce."],
  swaps: [{
    original: "mayonnaise",
    alternative: "Greek yogurt"
  }, {
    original: "celery",
    alternative: "cucumber"
  }]
}, {
  id: 6,
  name: "Creamy Tomato Pasta",
  image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 30,
  difficulty: "Easy",
  ingredients: [{
    name: "pasta",
    quantity: 300,
    unit: "g"
  }, {
    name: "canned tomatoes",
    quantity: 400,
    unit: "g"
  }, {
    name: "heavy cream",
    quantity: 100,
    unit: "ml"
  }, {
    name: "garlic",
    quantity: 3,
    unit: "cloves"
  }, {
    name: "onion",
    quantity: 1,
    unit: ""
  }, {
    name: "olive oil",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "basil",
    quantity: 5,
    unit: "leaves"
  }, {
    name: "salt",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Cook pasta according to package directions.", "Dice onion and mince garlic.", "Heat olive oil in a large pan over medium heat.", "Sauté onion until soft, about 5 minutes, then add garlic.", "Add canned tomatoes and simmer for 15 minutes.", "Stir in heavy cream and cook for 5 more minutes.", "Season with salt and torn basil leaves.", "Toss cooked pasta with the sauce and serve."],
  swaps: [{
    original: "heavy cream",
    alternative: "coconut cream or cashew cream"
  }, {
    original: "basil",
    alternative: "oregano or parsley"
  }]
}, {
  id: 7,
  name: "Vegetable Fried Rice",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 20,
  difficulty: "Easy",
  ingredients: [{
    name: "rice",
    quantity: 2,
    unit: "cups"
  }, {
    name: "eggs",
    quantity: 2,
    unit: ""
  }, {
    name: "carrots",
    quantity: 1,
    unit: ""
  }, {
    name: "peas",
    quantity: 1 / 2,
    unit: "cup"
  }, {
    name: "soy sauce",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "garlic",
    quantity: 2,
    unit: "cloves"
  }, {
    name: "green onions",
    quantity: 2,
    unit: ""
  }, {
    name: "sesame oil",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Cook rice and let it cool (day-old rice works best).", "Dice carrots and chop green onions.", "Scramble eggs in a large wok or skillet and set aside.", "Add oil to the wok and stir-fry carrots for 3 minutes.", "Add garlic and peas, cook for 2 minutes.", "Add rice and break up any clumps.", "Pour in soy sauce and sesame oil, stir well.", "Add scrambled eggs back in and top with green onions."],
  swaps: [{
    original: "peas",
    alternative: "corn or edamame"
  }, {
    original: "sesame oil",
    alternative: "vegetable oil"
  }]
}, {
  id: 8,
  name: "Classic Grilled Cheese",
  image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 10,
  difficulty: "Easy",
  ingredients: [{
    name: "bread",
    quantity: 2,
    unit: "slices"
  }, {
    name: "cheese",
    quantity: 60,
    unit: "g"
  }, {
    name: "butter",
    quantity: 2,
    unit: "tbsp"
  }],
  instructions: ["Butter one side of each bread slice.", "Place cheese between the unbuttered sides of the bread.", "Heat a skillet over medium heat.", "Place sandwich in the skillet, buttered side down.", "Cook until golden brown, about 3-4 minutes.", "Flip and cook the other side until golden and cheese is melted.", "Cut in half and serve hot."],
  swaps: [{
    original: "cheese",
    alternative: "any melting cheese like cheddar, mozzarella, or Swiss"
  }, {
    original: "butter",
    alternative: "mayonnaise for extra crispy exterior"
  }]
}, {
  id: 9,
  name: "Honey Garlic Chicken",
  image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 35,
  difficulty: "Medium",
  ingredients: [{
    name: "chicken thighs",
    quantity: 4,
    unit: ""
  }, {
    name: "honey",
    quantity: 4,
    unit: "tbsp"
  }, {
    name: "soy sauce",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "garlic",
    quantity: 4,
    unit: "cloves"
  }, {
    name: "ginger",
    quantity: 1,
    unit: "tsp"
  }, {
    name: "olive oil",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "cornstarch",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Mix honey, soy sauce, minced garlic, ginger, and cornstarch in a bowl.", "Season chicken thighs with salt and pepper.", "Heat olive oil in a large skillet over medium-high heat.", "Sear chicken skin-side down for 5 minutes until golden.", "Flip chicken and cook for another 5 minutes.", "Pour honey garlic sauce over chicken.", "Reduce heat and simmer for 15 minutes, basting occasionally.", "Serve with rice or vegetables."],
  swaps: [{
    original: "chicken thighs",
    alternative: "chicken breast or pork chops"
  }, {
    original: "honey",
    alternative: "maple syrup or brown sugar"
  }]
}, {
  id: 10,
  name: "Greek Salad",
  image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 15,
  difficulty: "Easy",
  ingredients: [{
    name: "cucumber",
    quantity: 1,
    unit: ""
  }, {
    name: "tomatoes",
    quantity: 2,
    unit: ""
  }, {
    name: "red onion",
    quantity: 1 / 2,
    unit: ""
  }, {
    name: "feta cheese",
    quantity: 100,
    unit: "g"
  }, {
    name: "olives",
    quantity: 1 / 2,
    unit: "cup"
  }, {
    name: "olive oil",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "lemon juice",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "oregano",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Chop cucumber, tomatoes, and red onion into bite-sized pieces.", "Place vegetables in a large bowl.", "Add olives and crumbled feta cheese.", "In a small bowl, whisk together olive oil, lemon juice, and oregano.", "Pour dressing over salad and toss gently.", "Let sit for 5 minutes to allow flavors to meld.", "Serve as a side dish or light meal."],
  swaps: [{
    original: "feta cheese",
    alternative: "goat cheese"
  }, {
    original: "lemon juice",
    alternative: "red wine vinegar"
  }]
}, {
  id: 11,
  name: "Banana Pancakes",
  image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 20,
  difficulty: "Easy",
  ingredients: [{
    name: "flour",
    quantity: 1,
    unit: "cup"
  }, {
    name: "banana",
    quantity: 1,
    unit: ""
  }, {
    name: "eggs",
    quantity: 2,
    unit: ""
  }, {
    name: "milk",
    quantity: 1 / 2,
    unit: "cup"
  }, {
    name: "sugar",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "baking powder",
    quantity: 2,
    unit: "tsp"
  }, {
    name: "butter",
    quantity: 2,
    unit: "tbsp"
  }],
  instructions: ["Mash banana in a large bowl.", "Add eggs, milk, and melted butter to the mashed banana and whisk.", "In another bowl, mix flour, sugar, and baking powder.", "Combine wet and dry ingredients until just mixed.", "Heat a non-stick pan over medium heat.", "Pour 1/4 cup batter for each pancake.", "Cook until bubbles form, then flip and cook until golden.", "Serve with maple syrup and fresh fruit."],
  swaps: [{
    original: "milk",
    alternative: "almond milk or oat milk"
  }, {
    original: "flour",
    alternative: "whole wheat flour or gluten-free flour"
  }]
}, {
  id: 12,
  name: "Beef Tacos",
  image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 25,
  difficulty: "Easy",
  ingredients: [{
    name: "ground beef",
    quantity: 500,
    unit: "g"
  }, {
    name: "taco shells",
    quantity: 8,
    unit: ""
  }, {
    name: "lettuce",
    quantity: 1,
    unit: "cup"
  }, {
    name: "tomato",
    quantity: 1,
    unit: ""
  }, {
    name: "cheese",
    quantity: 100,
    unit: "g"
  }, {
    name: "taco seasoning",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "onion",
    quantity: 1 / 2,
    unit: ""
  }],
  instructions: ["Brown ground beef in a large skillet over medium-high heat.", "Drain excess fat and add diced onion.", "Add taco seasoning and 1/4 cup water, simmer for 5 minutes.", "Warm taco shells according to package directions.", "Shred lettuce and dice tomato.", "Fill taco shells with seasoned beef.", "Top with lettuce, tomato, and shredded cheese.", "Serve with sour cream and salsa if desired."],
  swaps: [{
    original: "ground beef",
    alternative: "ground turkey or black beans"
  }, {
    original: "taco shells",
    alternative: "soft flour or corn tortillas"
  }]
}, {
  id: 13,
  name: "Caprese Salad",
  image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 10,
  difficulty: "Easy",
  ingredients: [{
    name: "tomatoes",
    quantity: 3,
    unit: ""
  }, {
    name: "mozzarella",
    quantity: 200,
    unit: "g"
  }, {
    name: "basil",
    quantity: 10,
    unit: "leaves"
  }, {
    name: "olive oil",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "balsamic vinegar",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "salt",
    quantity: 1 / 2,
    unit: "tsp"
  }, {
    name: "black pepper",
    quantity: 1 / 4,
    unit: "tsp"
  }],
  instructions: ["Slice tomatoes and mozzarella into 1/4 inch thick rounds.", "Arrange tomato and mozzarella slices alternating on a plate.", "Tuck fresh basil leaves between the slices.", "Drizzle with olive oil and balsamic vinegar.", "Season with salt and freshly ground black pepper.", "Let sit for 5 minutes before serving.", "Serve as an appetizer or light lunch."],
  swaps: [{
    original: "mozzarella",
    alternative: "burrata for extra creaminess"
  }, {
    original: "balsamic vinegar",
    alternative: "balsamic glaze"
  }]
}, {
  id: 14,
  name: "Chicken Caesar Salad",
  image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 20,
  difficulty: "Easy",
  ingredients: [{
    name: "chicken breast",
    quantity: 2,
    unit: ""
  }, {
    name: "romaine lettuce",
    quantity: 1,
    unit: "head"
  }, {
    name: "parmesan cheese",
    quantity: 50,
    unit: "g"
  }, {
    name: "croutons",
    quantity: 1,
    unit: "cup"
  }, {
    name: "caesar dressing",
    quantity: 4,
    unit: "tbsp"
  }, {
    name: "olive oil",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "salt",
    quantity: 1 / 2,
    unit: "tsp"
  }],
  instructions: ["Season chicken breasts with salt and pepper.", "Heat olive oil in a pan and cook chicken for 6-7 minutes per side.", "Let chicken rest for 5 minutes, then slice.", "Chop romaine lettuce and place in a large bowl.", "Add sliced chicken, croutons, and shaved parmesan.", "Drizzle with caesar dressing and toss well.", "Serve immediately with extra parmesan on top."],
  swaps: [{
    original: "chicken breast",
    alternative: "grilled shrimp or salmon"
  }, {
    original: "romaine lettuce",
    alternative: "kale or mixed greens"
  }]
}, {
  id: 15,
  name: "Mushroom Risotto",
  image: "https://images.unsplash.com/photo-1476124369491-c4f9c6c6f9e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 40,
  difficulty: "Medium",
  ingredients: [{
    name: "arborio rice",
    quantity: 1.5,
    unit: "cups"
  }, {
    name: "mushrooms",
    quantity: 300,
    unit: "g"
  }, {
    name: "vegetable broth",
    quantity: 4,
    unit: "cups"
  }, {
    name: "white wine",
    quantity: 1 / 2,
    unit: "cup"
  }, {
    name: "onion",
    quantity: 1,
    unit: ""
  }, {
    name: "parmesan cheese",
    quantity: 50,
    unit: "g"
  }, {
    name: "butter",
    quantity: 3,
    unit: "tbsp"
  }, {
    name: "garlic",
    quantity: 2,
    unit: "cloves"
  }],
  instructions: ["Heat vegetable broth in a pot and keep warm.", "Slice mushrooms and dice onion.", "Melt 2 tbsp butter in a large pan and sauté mushrooms until golden.", "Remove mushrooms and add remaining butter to the pan.", "Sauté onion and garlic until soft.", "Add rice and stir for 2 minutes until slightly toasted.", "Add wine and stir until absorbed.", "Add broth one ladle at a time, stirring constantly.", "Continue until rice is creamy and al dente, about 25 minutes.", "Stir in mushrooms and parmesan cheese before serving."],
  swaps: [{
    original: "white wine",
    alternative: "extra broth with lemon juice"
  }, {
    original: "mushrooms",
    alternative: "asparagus or peas"
  }]
}, {
  id: 16,
  name: "BBQ Pulled Pork Sandwich",
  image: "https://images.unsplash.com/photo-1619740455993-9e8c51f8c0f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 180,
  difficulty: "Medium",
  ingredients: [{
    name: "pork shoulder",
    quantity: 1,
    unit: "kg"
  }, {
    name: "bbq sauce",
    quantity: 1,
    unit: "cup"
  }, {
    name: "burger buns",
    quantity: 6,
    unit: ""
  }, {
    name: "coleslaw",
    quantity: 2,
    unit: "cups"
  }, {
    name: "brown sugar",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "paprika",
    quantity: 1,
    unit: "tbsp"
  }, {
    name: "garlic powder",
    quantity: 1,
    unit: "tsp"
  }, {
    name: "onion powder",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Mix brown sugar, paprika, garlic powder, and onion powder for the rub.", "Rub mixture all over pork shoulder.", "Place pork in slow cooker and cook on low for 8 hours.", "Alternatively, roast in oven at 300°F for 3 hours.", "Shred pork with two forks when tender.", "Mix shredded pork with BBQ sauce.", "Toast burger buns lightly.", "Pile pulled pork on buns and top with coleslaw."],
  swaps: [{
    original: "pork shoulder",
    alternative: "chicken thighs"
  }, {
    original: "coleslaw",
    alternative: "pickles or sauerkraut"
  }]
}, {
  id: 17,
  name: "Lemon Herb Salmon",
  image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 25,
  difficulty: "Easy",
  ingredients: [{
    name: "salmon fillets",
    quantity: 2,
    unit: ""
  }, {
    name: "lemon",
    quantity: 1,
    unit: ""
  }, {
    name: "dill",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "garlic",
    quantity: 2,
    unit: "cloves"
  }, {
    name: "olive oil",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "salt",
    quantity: 1 / 2,
    unit: "tsp"
  }, {
    name: "black pepper",
    quantity: 1 / 4,
    unit: "tsp"
  }],
  instructions: ["Preheat oven to 400°F (200°C).", "Place salmon fillets on a baking sheet lined with parchment paper.", "Drizzle with olive oil and season with salt and pepper.", "Top with minced garlic and chopped dill.", "Slice lemon and place slices on top of salmon.", "Bake for 15-18 minutes until salmon flakes easily.", "Squeeze fresh lemon juice over cooked salmon.", "Serve with roasted vegetables or rice."],
  swaps: [{
    original: "dill",
    alternative: "parsley or thyme"
  }, {
    original: "salmon",
    alternative: "cod or halibut"
  }]
}, {
  id: 18,
  name: "Chocolate Chip Cookies",
  image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 25,
  difficulty: "Easy",
  ingredients: [{
    name: "flour",
    quantity: 2,
    unit: "cups"
  }, {
    name: "butter",
    quantity: 1,
    unit: "cup"
  }, {
    name: "brown sugar",
    quantity: 1,
    unit: "cup"
  }, {
    name: "white sugar",
    quantity: 1 / 2,
    unit: "cup"
  }, {
    name: "eggs",
    quantity: 2,
    unit: ""
  }, {
    name: "chocolate chips",
    quantity: 2,
    unit: "cups"
  }, {
    name: "vanilla extract",
    quantity: 2,
    unit: "tsp"
  }, {
    name: "baking soda",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Preheat oven to 375°F (190°C).", "Cream together softened butter and both sugars.", "Beat in eggs and vanilla extract.", "In a separate bowl, mix flour and baking soda.", "Gradually mix dry ingredients into wet ingredients.", "Fold in chocolate chips.", "Drop spoonfuls of dough onto baking sheets.", "Bake for 10-12 minutes until edges are golden.", "Let cool on baking sheet for 5 minutes before transferring."],
  swaps: [{
    original: "chocolate chips",
    alternative: "nuts, dried fruit, or white chocolate"
  }, {
    original: "butter",
    alternative: "coconut oil"
  }]
}, {
  id: 19,
  name: "Vegetable Soup",
  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 35,
  difficulty: "Easy",
  ingredients: [{
    name: "carrots",
    quantity: 2,
    unit: ""
  }, {
    name: "celery",
    quantity: 2,
    unit: "stalks"
  }, {
    name: "onion",
    quantity: 1,
    unit: ""
  }, {
    name: "tomatoes",
    quantity: 2,
    unit: ""
  }, {
    name: "vegetable broth",
    quantity: 4,
    unit: "cups"
  }, {
    name: "garlic",
    quantity: 3,
    unit: "cloves"
  }, {
    name: "olive oil",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "thyme",
    quantity: 1,
    unit: "tsp"
  }],
  instructions: ["Dice all vegetables into small, uniform pieces.", "Heat olive oil in a large pot over medium heat.", "Sauté onion, carrots, and celery for 5 minutes.", "Add minced garlic and cook for 1 minute.", "Add diced tomatoes and vegetable broth.", "Season with thyme, salt, and pepper.", "Bring to a boil, then reduce heat and simmer for 20 minutes.", "Serve hot with crusty bread."],
  swaps: [{
    original: "vegetable broth",
    alternative: "chicken broth"
  }, {
    original: "thyme",
    alternative: "oregano or basil"
  }]
}, {
  id: 20,
  name: "Peanut Butter Smoothie",
  image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  cookTime: 5,
  difficulty: "Easy",
  ingredients: [{
    name: "banana",
    quantity: 1,
    unit: ""
  }, {
    name: "peanut butter",
    quantity: 2,
    unit: "tbsp"
  }, {
    name: "milk",
    quantity: 1,
    unit: "cup"
  }, {
    name: "honey",
    quantity: 1,
    unit: "tbsp"
  }, {
    name: "ice",
    quantity: 1,
    unit: "cup"
  }, {
    name: "vanilla extract",
    quantity: 1 / 2,
    unit: "tsp"
  }],
  instructions: ["Add all ingredients to a blender.", "Blend on high speed until smooth and creamy.", "Add more milk if too thick, or more ice if too thin.", "Pour into a glass and enjoy immediately.", "Optional: top with granola or sliced banana."],
  swaps: [{
    original: "peanut butter",
    alternative: "almond butter or cashew butter"
  }, {
    original: "milk",
    alternative: "almond milk or oat milk"
  }]
}];