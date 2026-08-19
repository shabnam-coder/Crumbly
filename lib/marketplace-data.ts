export type Product = {
  id: string
  name: string
  category: string
  description: string
  price: number
  rating: number
  reviews: number
  seller: string
  location: string
  prepTime: string
  image: string
  ingredients: string[]
  tags: string[]
  sizes: { label: string; price: number }[]
}

export const categories = ['All', 'Cakes', 'Cupcakes', 'Cookies', 'Pastries']

export const products: Product[] = [
  {
    id: 'strawberry-cloud-cake', name: 'Strawberry Cloud Cake', category: 'Cakes',
    description: 'Soft vanilla sponge, fresh berries, and clouds of whipped cream.', price: 18, rating: 4.9, reviews: 42,
    seller: 'Luna Bakery', location: 'Tashkent', prepTime: '2 hours',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Strawberry', 'Cream', 'Eggs', 'Wheat'], tags: ['Vegetarian', 'Popular'],
    sizes: [{ label: 'Small', price: 0 }, { label: 'Medium', price: 7 }, { label: 'Large', price: 14 }],
  },
  {
    id: 'dark-chocolate-tart', name: 'Dark Chocolate Tart', category: 'Cakes',
    description: 'Silky 70% chocolate ganache resting on a crisp cocoa shell.', price: 22, rating: 4.8, reviews: 29,
    seller: 'Miette Studio', location: 'Tashkent', prepTime: '90 minutes',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Dark chocolate', 'Butter', 'Cocoa', 'Wheat'], tags: ['New'],
    sizes: [{ label: 'Small', price: 0 }, { label: 'Medium', price: 8 }, { label: 'Large', price: 16 }],
  },
  {
    id: 'vanilla-birthday-cupcake', name: 'Vanilla Birthday Cupcake', category: 'Cupcakes',
    description: 'Buttery vanilla crumb finished with a light, dreamy buttercream.', price: 6, rating: 4.7, reviews: 18,
    seller: 'The Oven Room', location: 'Tashkent', prepTime: '45 minutes',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Vanilla', 'Butter', 'Eggs', 'Wheat'], tags: ['Vegetarian'],
    sizes: [{ label: 'Single', price: 0 }, { label: 'Box of 6', price: 24 }, { label: 'Box of 12', price: 48 }],
  },
  {
    id: 'salted-caramel-cookies', name: 'Salted Caramel Cookies', category: 'Cookies',
    description: 'Chewy brown butter cookies with caramel pools and sea salt.', price: 9, rating: 4.9, reviews: 36,
    seller: 'Crumb & Co.', location: 'Tashkent', prepTime: '35 minutes',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Caramel', 'Butter', 'Brown sugar', 'Wheat'], tags: ['Popular'],
    sizes: [{ label: 'Box of 4', price: 0 }, { label: 'Box of 8', price: 7 }, { label: 'Box of 12', price: 12 }],
  },
  {
    id: 'pistachio-croissant', name: 'Pistachio Croissant', category: 'Pastries',
    description: 'Flaky, buttery layers filled with pistachio frangipane.', price: 7, rating: 4.8, reviews: 24,
    seller: 'Luna Bakery', location: 'Tashkent', prepTime: '30 minutes',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Pistachio', 'Butter', 'Almond', 'Wheat'], tags: ['New'],
    sizes: [{ label: 'Single', price: 0 }, { label: 'Box of 4', price: 17 }, { label: 'Box of 8', price: 30 }],
  },
  {
    id: 'lemon-cheesecake', name: 'Lemon Cheesecake', category: 'Cakes',
    description: 'Bright lemon curd, whipped cream cheese, and a biscuit base.', price: 20, rating: 4.9, reviews: 31,
    seller: 'Miette Studio', location: 'Tashkent', prepTime: '3 hours',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=85',
    ingredients: ['Lemon', 'Cream cheese', 'Eggs', 'Wheat'], tags: ['Vegetarian'],
    sizes: [{ label: 'Small', price: 0 }, { label: 'Medium', price: 8 }, { label: 'Large', price: 15 }],
  },
]

export function getProduct(id: string) {
  return products.find((product) => product.id === id)
}
