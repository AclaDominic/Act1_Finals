# Personal Website - Vue.js SPA

A modern, responsive personal website built with Vue.js 3, Vue Router, and Bootstrap Vue 3.

## Features

- **About Me Section**: Showcase your personal information, skills, and experience
- **Photo Gallery**: Display 6+ images in a responsive grid layout
- **Contact Form**: Simple contact form with email and message fields
- **Responsive Design**: Mobile-friendly layout using Bootstrap
- **Vue Router**: Single Page Application with client-side routing

## Project Setup

### Prerequisites
- Node.js v22.14.0 (or higher)
- npm 11.1.0 (or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/       # Reusable Vue components
│   └── NavBar.vue   # Navigation component
├── views/           # Page components
│   ├── HomeView.vue
│   ├── AboutView.vue
│   ├── GalleryView.vue
│   └── ContactView.vue
├── router/          # Vue Router configuration
│   └── index.js
├── assets/
│   ├── images/      # Image assets
│   │   └── gallery/ # Gallery images (add your images here)
│   └── styles/      # Custom CSS
│       └── main.css
├── App.vue          # Root component
└── main.js          # Application entry point
```

## Adding Your Images

To replace the placeholder images in the gallery:

1. Add your images to `src/assets/images/gallery/`
2. Name them sequentially: `gallery-1.jpg`, `gallery-2.jpg`, etc.
3. Update `src/views/GalleryView.vue`:

```javascript
import image1 from '@/assets/images/gallery/gallery-1.jpg'
import image2 from '@/assets/images/gallery/gallery-2.jpg'
// ... etc

data() {
  return {
    images: [image1, image2, image3, image4, image5, image6]
  }
}
```

Or use the `images` array in the component and replace the placeholder URLs with your image paths.

## Routes

- `/` - Home page
- `/about` - About Me section
- `/gallery` - Photo Gallery
- `/contact` - Contact form

## Technologies Used

- Vue.js 3
- Vue Router 4
- Bootstrap 5
- Bootstrap Vue 3
- Vite

## License

This project is for educational purposes.

