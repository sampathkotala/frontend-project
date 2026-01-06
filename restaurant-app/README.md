# MFC Restaurant - Online Ordering Platform

A modern, responsive React-based online restaurant ordering platform with food and beverage ordering capabilities.

## 🌟 Features

### Core Functionality
- ✅ Browse restaurant menu (foods & beverages)
- ✅ Add items to cart
- ✅ Update quantity in cart
- ✅ View order summary with pricing breakdown
- ✅ Place an order with customer details
- ✅ Order confirmation page
- ✅ Responsive design for mobile & desktop

### Technical Features
- ✅ React 18 with Vite
- ✅ React Router for navigation
- ✅ Context API for state management
- ✅ LocalStorage for cart persistence
- ✅ Tailwind CSS for styling
- ✅ Category filtering (Food / Beverages / Combos)
- ✅ Real-time search functionality
- ✅ Form validation
- ✅ GST calculation (10%)
- ✅ Delivery charges (Free above ₹500)

## 📁 Project Structure

```
restaurant-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with cart icon
│   │   ├── ProductCard.jsx     # Individual menu item card
│   │   ├── CartPanel.jsx       # Side cart panel
│   │   └── CheckoutModal.jsx   # Checkout form modal (optional)
│   ├── pages/
│   │   ├── Home.jsx            # Home page with hero and features
│   │   ├── Menu.jsx            # Menu page with filtering
│   │   ├── Checkout.jsx        # Checkout page with form
│   │   └── OrderSuccess.jsx    # Order confirmation page
│   ├── context/
│   │   └── CartContext.jsx     # Cart state management
│   ├── data/
│   │   └── menu.json           # Menu items data
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles with Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd restaurant-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📱 Pages & Features

### Home Page (`/`)
- Hero banner with call-to-action
- Restaurant statistics
- Popular dishes showcase
- Beverage highlights
- CTA section

### Menu Page (`/menu`)
- Complete menu display
- Category filters (All, Food, Beverage, Combo)
- Real-time search
- Add to cart functionality
- Responsive grid layout

### Cart Panel (Side Panel)
- View all cart items
- Update quantities
- Remove items
- Price breakdown (Subtotal, GST, Delivery, Total)
- Proceed to checkout

### Checkout Page (`/checkout`)
- Customer details form (Name, Phone, Address)
- Payment method selection
- Order summary
- Form validation
- Place order functionality

### Order Success Page (`/order-success`)
- Order confirmation
- Order ID display
- Order details summary
- Navigation options

## 🛒 Cart Functionality

The cart persists using LocalStorage, so items remain even after page refresh or browser close.

**Cart Features:**
- Add items from menu
- Increase/decrease quantity
- Remove items
- Auto-calculate totals
- GST calculation (10%)
- Delivery charges (₹50, free above ₹500)

## 📊 Data Structure

### Menu Item
```json
{
  "id": 1,
  "name": "Chicken Biryani",
  "category": "Food",
  "price": 220,
  "description": "Aromatic basmati rice with spiced chicken",
  "image": "🍛"
}
```

### Cart Item
```json
{
  "id": 1,
  "name": "Chicken Biryani",
  "price": 220,
  "qty": 2,
  "total": 440
}
```

### Order Object
```json
{
  "orderId": 983459,
  "customer": {
    "name": "Sampath",
    "phone": "9876543210",
    "address": "Hyderabad"
  },
  "items": [...],
  "totalAmount": 530,
  "paymentMethod": "Cash",
  "date": "2024-01-15T10:30:00.000Z"
}
```

## 🎨 Styling

The project uses Tailwind CSS for all styling:
- Responsive design with mobile-first approach
- Modern UI with clean design
- Smooth transitions and hover effects
- Consistent color scheme (Red theme)

## 🔧 Technologies Used

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management
- **LocalStorage API** - Data persistence

## 📝 Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge
- Opera

## 🚀 Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
```json
"homepage": "https://username.github.io/restaurant-app",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run `npm run deploy`

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Development Notes

- Cart data is stored in browser's localStorage
- Orders are saved to localStorage (can be extended to backend)
- All images use emoji placeholders (can be replaced with actual images)
- The project is frontend-only (no backend required)

---

**Enjoy your meal! 🍽️**

