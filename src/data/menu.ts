export type MenuItem = { name: string; detail: string; price: string; tag?: string }
export const menu: MenuItem[] = [
  { name: 'Cutting Chai', detail: 'Strong, kadak, just the way mornings should be.', price: '₹15', tag: 'Bestseller' },
  { name: 'Adrak Chai', detail: 'Freshly crushed ginger with a little extra warmth.', price: '₹20' },
  { name: 'Masala Chai', detail: 'Our house blend of warming, fragrant spices.', price: '₹20', tag: 'House special' },
  { name: 'Elaichi Chai', detail: 'A gentle cardamom fragrance in every sip.', price: '₹20' },
  { name: 'Kulhad Chai', detail: 'Slow sips, earthy notes, old-school feels.', price: '₹30', tag: 'Must try' },
  { name: 'Lemon Tea', detail: 'Light, bright and freshly brewed.', price: '₹20' },
]
export const bites: MenuItem[] = [
  { name: 'Bun Maska', detail: 'Soft bun, generous butter.', price: '₹30' },
  { name: 'Samosa', detail: 'Crispy outside, spicy inside.', price: '₹15' },
  { name: 'Toast & Butter', detail: 'A simple classic with chai.', price: '₹25' },
]