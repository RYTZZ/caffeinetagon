export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'espresso', label: 'Espresso Bar' },
  { id: 'nocoffee', label: 'Non-Coffee' },
  { id: 'pastries', label: 'Pastries & Bites' }
];

export const PRODUCTS = [
  {
    id: 'sig-latte',
    category: 'espresso',
    name: 'Caffeine-tagon Signature Latte',
    price: 160,
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop',
    desc: 'A smooth and creamy signature latte created especially for Caffeine-tagon, combining rich espresso with perfectly balanced milk and sweetness.',
    flavorProfile: 'Smooth, creamy, caramel undertones with a refined espresso finish.',
    ingredients: 'Espresso, fresh milk, house-made sweetener.',
    allergens: 'Contains milk/dairy. May contain traces of soy depending on ingredients used.',
    dietary: 'Vegetarian-friendly (contains dairy).',
    availability: 'Available all day',
    sizes: ['12oz', '16oz'],
    optionGroups: {
      temperature: { label: 'Temperature', default: 'Hot', options: ['Hot', 'Iced'] },
      sweetness: { label: 'Sweetness', default: 'Regular', options: ['Regular', 'Less Sweet', 'Extra Sweet'] },
      extras: { label: 'Extras', default: [], options: ['Add Extra Espresso'] }
    },
    signature: true,
    sideLabel: 'The Classic',
    sideNum: '01'
  },
  {
    id: 'caramel-macc',
    category: 'espresso',
    name: 'Caramel Macchiato',
    price: 160,
    img: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=800&auto=format&fit=crop',
    desc: 'Espresso layered with steamed milk and vanilla, finished with a generous swirl of house caramel.',
    flavorProfile: 'Rich vanilla sweetness, buttery caramel top note, balanced espresso base.',
    ingredients: 'Espresso, fresh milk, vanilla syrup, caramel drizzle.',
    allergens: 'Contains milk/dairy.',
    dietary: 'Vegetarian-friendly (contains dairy).',
    availability: 'Available all day',
    sizes: ['12oz', '16oz'],
    optionGroups: {
      temperature: { label: 'Temperature', default: 'Hot', options: ['Hot', 'Iced'] },
      sweetness: { label: 'Sweetness', default: 'Regular', options: ['Regular', 'Less Sweet', 'Extra Sweet'] },
      extras: { label: 'Extras', default: [], options: ['Add Extra Espresso', 'Extra Caramel'] }
    }
  },
  {
    id: 'cafe-mocha',
    category: 'espresso',
    name: 'Café Mocha',
    price: 155,
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop',
    desc: 'Espresso and dark cocoa meet steamed milk for a rich, chocolatey cup with a soft coffee finish.',
    flavorProfile: 'Deep dark cocoa sweetness harmonious with roasted espresso.',
    ingredients: 'Espresso, dark cocoa, fresh milk, house-made sweetener.',
    allergens: 'Contains milk/dairy. May contain traces of soy.',
    dietary: 'Vegetarian-friendly (contains dairy).',
    availability: 'Available all day',
    sizes: ['12oz', '16oz'],
    optionGroups: {
      temperature: { label: 'Temperature', default: 'Hot', options: ['Hot', 'Iced'] },
      sweetness: { label: 'Sweetness', default: 'Regular', options: ['Regular', 'Less Sweet', 'Extra Sweet'] },
      extras: { label: 'Extras', default: [], options: ['Add Extra Espresso', 'Whipped Cream'] }
    },
    signature: true,
    sideLabel: 'The Bold Side',
    sideNum: '04'
  },
  {
    id: 'matcha-latte',
    category: 'nocoffee',
    name: 'Matcha Latte',
    price: 165,
    img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop',
    desc: 'Stone-ground ceremonial matcha whisked with fresh milk for a smooth, gently sweet, grassy-green cup.',
    flavorProfile: 'Earthy, umami matcha sweetness blended with silky creamy milk.',
    ingredients: 'Matcha powder, fresh milk, house-made sweetener.',
    allergens: 'Contains milk/dairy.',
    dietary: 'Lower caffeine option. Vegetarian.',
    availability: 'Available all day',
    sizes: ['12oz', '16oz'],
    optionGroups: {
      temperature: { label: 'Temperature', default: 'Hot', options: ['Hot', 'Iced'] },
      sweetness: { label: 'Sweetness', default: 'Regular', options: ['Regular', 'Less Sweet', 'Extra Sweet'] },
      extras: { label: 'Extras', default: [], options: ['Add Oat Milk Substitute'] }
    },
    signature: true,
    sideLabel: 'The Chill Side',
    sideNum: '05'
  },
  {
    id: 'strawberry-matcha',
    category: 'nocoffee',
    name: 'Strawberry Matcha',
    price: 180,
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop',
    desc: 'Layers of real strawberry puree and stone-ground matcha over fresh milk — sweet, tart, and vibrant.',
    flavorProfile: 'Fruity strawberry tartness transitioning into earthy matcha cream.',
    ingredients: 'Matcha powder, strawberry puree, fresh milk.',
    allergens: 'Contains milk/dairy, strawberry.',
    dietary: 'Vegetarian.',
    availability: 'Available all day',
    sizes: ['16oz', '20oz'],
    optionGroups: {
      temperature: { label: 'Temperature', default: 'Iced', options: ['Iced'] },
      sweetness: { label: 'Sweetness', default: 'Regular', options: ['Regular', 'Less Sweet', 'Extra Sweet'] },
      extras: { label: 'Extras', default: [], options: ['Extra Strawberry Puree'] }
    },
    signature: true,
    sideLabel: 'The Green Side',
    sideNum: '03'
  },
  {
    id: 'butter-croissant',
    category: 'pastries',
    name: 'Butter Croissant',
    price: 110,
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop',
    desc: 'Buttery, flaky, and baked fresh each morning — a simple French classic done properly.',
    flavorProfile: 'Rich butter aroma, crisp flaky exterior, airy soft interior.',
    ingredients: 'Wheat flour, French butter, yeast, sea salt, sugar.',
    allergens: 'Contains gluten, milk/dairy. May contain egg traces.',
    dietary: 'Vegetarian.',
    availability: 'Baked daily, while supplies last',
    sizes: ['Standard'],
    optionGroups: {
      preparation: { label: 'Preparation', default: 'Warmed', options: ['Warmed', 'Room Temp'] },
      extras: { label: 'Extras', default: [], options: ['Add Butter', 'Add Strawberry Jam'] }
    }
  },
  {
    id: 'choc-croissant',
    category: 'pastries',
    name: 'Chocolate Croissant',
    price: 130,
    img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop',
    desc: 'A butter croissant laminated with two dark chocolate batons, baked until golden and melted.',
    flavorProfile: 'Flaky buttery pastry with warm molten dark chocolate core.',
    ingredients: 'Wheat flour, butter, dark chocolate (60%), yeast, sugar.',
    allergens: 'Contains gluten, milk/dairy, soy. May contain egg.',
    dietary: 'Vegetarian.',
    availability: 'Baked daily, while supplies last',
    sizes: ['Standard'],
    optionGroups: {
      preparation: { label: 'Preparation', default: 'Warmed', options: ['Warmed', 'Room Temp'] }
    }
  },
  {
    id: 'basque-cheesecake',
    category: 'pastries',
    name: 'Basque Cheesecake',
    price: 180,
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop',
    desc: 'Burnt-top, creamy-centered cheesecake with a caramelized crust and smooth custard center.',
    flavorProfile: 'Caramelized burnt exterior, velvety custard sweetness, slight tangy finish.',
    ingredients: 'Cream cheese, fresh eggs, sugar, heavy cream, vanilla.',
    allergens: 'Contains milk/dairy, egg.',
    dietary: 'Gluten-conscious (no wheat crust base).',
    availability: 'Limited daily slices',
    sizes: ['Slice'],
    optionGroups: {
      extras: { label: 'Extras', default: [], options: ['Add Caramel Drizzle', 'Add Berry Compote'] }
    }
  },
  {
    id: 'chicken-pesto',
    category: 'pastries',
    name: 'Chicken Pesto Toast',
    price: 210,
    img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
    desc: 'Toasted artisanal sourdough topped with fresh basil pesto, roasted chicken breast, and shaved parmesan.',
    flavorProfile: 'Savory herb basil flavor, roasted chicken bite, crusty sourdough crunch.',
    ingredients: 'Artisanal sourdough, roasted chicken breast, basil pine nut pesto, parmesan, olive oil.',
    allergens: 'Contains gluten, milk/dairy, tree nuts (pine nuts in pesto), poultry.',
    dietary: 'High protein.',
    availability: 'Available until 6:00 PM',
    sizes: ['Standard Toast'],
    optionGroups: {
      preparation: { label: 'Toast Level', default: 'Medium Crisp', options: ['Light Toast', 'Medium Crisp', 'Extra Crisp'] },
      extras: { label: 'Extras', default: [], options: ['Add Extra Chicken', 'No Parmesan Cheese'] }
    }
  },
  {
    id: 'french-toast',
    category: 'pastries',
    name: 'French Toast',
    price: 170,
    img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=800&auto=format&fit=crop',
    desc: 'Thick-cut brioche soaked in vanilla egg custard and pan-seared in butter, served with pure maple syrup.',
    flavorProfile: 'Warm vanilla spice, soft custard center, golden seared crust with sweet syrup.',
    ingredients: 'Brioche bread, eggs, milk, French butter, pure maple syrup, powdered sugar.',
    allergens: 'Contains gluten, milk/dairy, egg.',
    dietary: 'Vegetarian.',
    availability: 'All day breakfast item',
    sizes: ['Standard'],
    optionGroups: {
      extras: { label: 'Extras', default: [], options: ['Add Fresh Berry Mix', 'Extra Maple Syrup'] }
    }
  }
];

