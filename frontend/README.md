# Store1920 - Elegant E-commerce Frontend

## ✨ Design Features

### Color Palette
- **Primary**: Warm gold/amber tones (#b8894e) for elegance
- **Dark**: Charcoal/navy tones for contrast
- **Accents**: Subtle gradients and shadows

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (clean, modern)

### UI Elements
- Rounded corners with subtle shadows
- Smooth hover transitions
- Gradient backgrounds
- Clean spacing and padding
- Card-based layouts

## 📁 Project Structure

```
store1920/
├── app/
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── order-success/[id]/page.tsx
│   ├── products/[id]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ErrorMessage.tsx
│   ├── Loading.tsx
│   ├── Navbar.tsx
│   └── ProductCard.tsx
├── lib/
│   ├── api.ts
│   └── CartContext.tsx
├── types/
│   └── index.ts
└── config files
```

## 🚀 Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Run development server
npm run dev
```

## 💡 Code Quality Features

### Clean Code
- Short, focused functions
- Clear variable names
- Minimal nesting
- DRY principles

### Type Safety
- Full TypeScript coverage
- Strict type checking
- Interface definitions

### Component Structure
- Single responsibility
- Reusable components
- Clear props interfaces

### State Management
- Clean Context API usage
- LocalStorage persistence
- Optimistic updates

## 🎨 Styling Approach

### Utility Classes
- Custom Tailwind config
- Reusable component classes
- Consistent spacing system

### Custom CSS Classes
```css
.btn-primary   - Primary button style
.btn-secondary - Secondary button style
.card          - Card container
.input-field   - Form input style
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Flexible grid layouts
- Touch-friendly interactions

## ⚡ Performance

- Next.js Image optimization
- Code splitting
- Lazy loading
- Minimal bundle size

## 🔧 Configuration

### Environment Variables
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Tailwind Config
- Custom color palette
- Extended spacing
- Custom fonts

## 📄 Pages Overview

### Home (`/`)
- Product grid
- Search and filters
- Category selection

### Product Detail (`/products/[id]`)
- Large product image
- Quantity selector
- Add to cart

### Cart (`/cart`)
- Cart items list
- Quantity updates
- Order summary

### Checkout (`/checkout`)
- Shipping form
- Order preview
- Validation

### Order Success (`/order-success/[id]`)
- Confirmation message
- Order details
- Continue shopping

## 🎯 Features

- ✅ Clean, elegant design
- ✅ Smooth animations
- ✅ Type-safe code
- ✅ Responsive layout
- ✅ Cart persistence
- ✅ Error handling
- ✅ Loading states

## 🛠️ Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Axios
- Context API

## 📝 Code Standards

### Naming Conventions
- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_CASE
- Files: kebab-case or PascalCase

### Component Structure
```tsx
// 1. Imports
// 2. Type definitions
// 3. Component function
// 4. State and hooks
// 5. Event handlers
// 6. Effects
// 7. Render logic
```

### TypeScript Usage
- Always define interfaces
- Use type inference
- Avoid `any` type
- Use strict mode

## 🎨 Design Principles

1. **Simplicity** - Clean, uncluttered layouts
2. **Elegance** - Subtle gradients and shadows
3. **Consistency** - Uniform spacing and colors
4. **Responsiveness** - Works on all devices
5. **Performance** - Fast load times

## 📦 Dependencies

### Core
- next: ^14.0.4
- react: ^18.2.0
- typescript: ^5.3.3

### Utilities
- axios: ^1.6.2
- tailwindcss: ^3.3.6

## 🚨 Important Notes

- Run backend on port 5000
- Frontend runs on port 3000
- Requires Node.js 18+
- Images from Unsplash

## 📧 Support

For issues or questions, check the code comments or API documentation.

---

**Built with attention to detail and code quality** 🎨
