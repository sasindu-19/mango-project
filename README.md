# SOLARA — Premium Mango Juice Landing Page

A sophisticated scrollytelling landing page featuring smooth canvas-based image sequence animation powered by GSAP ScrollTrigger.

## 🎯 Features

- **Smooth Canvas Animation**: 168 frames (001-168) rendered on HTML5 Canvas for maximum performance
- **GSAP ScrollTrigger**: Premium scroll-synchronized animation with perfect scrubbing
- **Image Preloader**: Smart preloading system with progress indicator to prevent flickering
- **Responsive Design**: Adapts beautifully to all screen sizes with object-fit contain logic
- **Luxury Aesthetics**: Mango-themed color palette with sophisticated typography
- **Pinned Animation**: Canvas stays fixed while user scrolls through 4000px of content
- **Seamless Transitions**: Smooth fade to product section after animation completes

## 📁 Project Structure

```
mango-project/
├── index.html           # Main HTML file with GSAP CDN links
├── style.css            # Premium styling with mango theme
├── script.js            # Animation logic with image preloader
└── assets/
    └── images/
        ├── ezgif-frame-001.jpg
        ├── ezgif-frame-002.jpg
        ├── ...
        └── ezgif-frame-168.jpg
```

## 🚀 Setup Instructions

### 1. Add Your Images

Place your image sequence in the `assets/images/` folder:
- Files must be named: `ezgif-frame-001.jpg` through `ezgif-frame-168.jpg`
- Recommended dimensions: 1920x1080 or higher
- Format: JPG (for best performance) or PNG

### 2. Launch the Project

Open `index.html` in a modern browser:
- Chrome (recommended)
- Firefox
- Safari
- Edge

Or use a local server:
```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server)
npx http-server
```

Then visit: `http://localhost:8000`

## 🎨 Customization Guide

### Change Frame Range

Edit `CONFIG` object in `script.js`:

```javascript
const CONFIG = {
    startFrame: 1,      // Your first frame number
    endFrame: 168,      // Your last frame number
    scrollDistance: 4000, // Adjust scroll duration
};
```

### Adjust Scroll Duration

Longer `scrollDistance` = slower, more premium feel:
- 3000px = Fast (3 seconds of scrolling)
- 4000px = Medium (default, 4 seconds)
- 5000px = Slow (5 seconds, very luxurious)

### Modify Colors

Edit CSS variables in `style.css`:

```css
:root {
    --color-primary: #FF9B42;    /* Main mango orange */
    --color-secondary: #FFC56E;  /* Light golden */
    --color-accent: #FF7B1C;     /* Deep orange */
    --color-dark: #1A1612;       /* Background */
    --color-light: #FFF8EF;      /* Text */
}
```

### Change Typography

Replace Google Fonts in `index.html`:

```html
<!-- Current fonts -->
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Serif+Display&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
```

Update CSS variables:

```css
:root {
    --font-display: 'Your Display Font', serif;
    --font-body: 'Your Body Font', sans-serif;
    --font-accent: 'Your Accent Font', serif;
}
```

### Edit Content

Modify text in `index.html`:

```html
<!-- Brand name -->
<span class="title-line">SOLARA</span>

<!-- Tagline -->
<span class="title-subtitle">Golden Mango Elixir</span>

<!-- Product cards -->
<div class="product-card">
    <div class="card-number">01</div>
    <h3 class="card-title">Your Title</h3>
    <p class="card-description">Your description...</p>
</div>
```

## ⚡ Performance Tips

1. **Image Optimization**: Compress images to 80-90% quality for faster loading
2. **WebP Format**: Consider using WebP instead of JPG for 25-35% smaller file sizes
3. **Lazy Loading**: Images are preloaded before animation starts
4. **Canvas Rendering**: More efficient than DOM-based animation for 29+ frames

## 🎬 How It Works

1. **Loading Phase**: 
   - Preloads all 168 images (frames 001-168)
   - Shows progress bar
   - Caches images to prevent flickering

2. **Canvas Setup**:
   - Calculates optimal canvas size
   - Uses object-fit contain logic
   - Handles responsive resizing

3. **Scroll Animation**:
   - GSAP ScrollTrigger pins the hero section
   - Scrubs through frames based on scroll position
   - 4000px scroll distance for smooth experience

4. **Transition**:
   - Hero text fades out during scroll
   - Product section animates in with stagger effect
   - Natural scroll resumes after animation

## 🔧 Troubleshooting

### Images Not Loading
- Check file paths in browser console
- Verify image names match: `ezgif-frame-001.jpg` to `ezgif-frame-168.jpg`
- Ensure images are in `assets/images/` folder

### Animation Stuttering
- Reduce image file sizes (compress to <200KB each)
- Lower scroll distance (try 3000px)
- Close other browser tabs

### Canvas Not Showing
- Check browser console for errors
- Ensure GSAP CDN links are loading
- Try hard refresh (Ctrl+Shift+R)

### Loading Screen Won't Disappear
- Check if images are accessible
- Open browser console for error messages
- Verify file paths are correct

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🎯 Advanced Features

### Add More Sections

After `.product-section`, add new sections:

```html
<section class="your-section">
    <!-- Your content -->
</section>
```

Animate them with ScrollTrigger:

```javascript
gsap.from(".your-section", {
    opacity: 0,
    y: 100,
    scrollTrigger: {
        trigger: ".your-section",
        start: "top 80%",
        end: "top 50%",
        scrub: true
    }
});
```

### Change Image Format

To use PNG or WebP:

```javascript
const CONFIG = {
    imageExtension: '.png', // or '.webp'
};
```

### Adjust Canvas Size

Modify `resizeCanvas()` in `script.js`:

```javascript
// Current: 90% of viewport
canvasWidth = windowWidth * 0.9;

// Full width option:
canvasWidth = windowWidth;

// Custom size:
canvasWidth = Math.min(windowWidth, 1600); // Max 1600px
```

## 📄 License

Free to use for personal and commercial projects.

## 🙌 Credits

- **GSAP**: Animation library by GreenSock
- **Fonts**: Google Fonts (DM Serif Display, Jost, Cormorant Garamond)
- **Design**: Premium mango-themed aesthetic

---

**Enjoy your premium scrollytelling experience! 🥭✨**
