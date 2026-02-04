# 🚀 QUICK START GUIDE

## Get Started in 3 Steps

### Step 1: Add Your Images (Option A - Use Real Images)

Place your mango juice photo sequence in `assets/images/`:
- Name them: `ezgif-frame-140.jpg` through `ezgif-frame-168.jpg`
- 29 total images
- Recommended size: 1920x1080px

### Step 1: Generate Placeholders (Option B - Test First)

If you don't have images yet:
1. Open `placeholder-generator.html` in your browser
2. Click "Generate All Placeholders"
3. Click "Download All as ZIP"
4. Extract the ZIP into the `assets/images/` folder

### Step 2: Launch the Website

Simply open `index.html` in a modern browser:
- Chrome ✅ (Recommended)
- Firefox ✅
- Safari ✅
- Edge ✅

**OR** use a local server for best performance:

```bash
# If you have Python installed:
python -m http.server 8000

# If you have Node.js installed:
npx http-server
```

Then visit: `http://localhost:8000`

### Step 3: Scroll and Enjoy!

Scroll down to see the smooth mango juice animation come to life.

---

## 🎨 Quick Customizations

### Change the Brand Name
Edit `index.html` (line 35-36):
```html
<span class="title-line">YOUR BRAND</span>
<span class="title-subtitle">Your Tagline</span>
```

### Adjust Scroll Speed
Edit `script.js` (line 11):
```javascript
scrollDistance: 4000, // Lower = faster, Higher = slower
```

### Change Colors
Edit `style.css` (lines 3-8):
```css
--color-primary: #FF9B42;    /* Your main color */
--color-accent: #FF7B1C;     /* Your accent color */
```

---

## 📁 Files Overview

- **index.html** - Main page structure
- **style.css** - All styling and colors
- **script.js** - GSAP animation logic
- **placeholder-generator.html** - Tool to create test images
- **README.md** - Full documentation

---

## ⚡ Performance Tips

1. Compress your images to 80-90% quality
2. Keep each image under 200KB for fast loading
3. Use JPG format (smaller than PNG)
4. Close other browser tabs while testing

---

## 🐛 Troubleshooting

**Problem:** Loading screen won't disappear
**Solution:** Check browser console (F12) for errors. Verify image paths.

**Problem:** Animation is choppy
**Solution:** Compress images, reduce scroll distance, or use fewer frames.

**Problem:** Images not loading
**Solution:** Ensure files are named correctly: `ezgif-frame-140.jpg` to `ezgif-frame-168.jpg`

---

## 🎯 What Makes This Special

✨ **Canvas-based rendering** for silky-smooth animation
✨ **GSAP ScrollTrigger** for professional scroll effects
✨ **Smart preloader** prevents flickering
✨ **Fully responsive** looks perfect on mobile and desktop
✨ **Premium design** with mango-themed luxury aesthetics

---

**Need help? Check README.md for detailed documentation.**

Enjoy your premium scrollytelling experience! 🥭✨
