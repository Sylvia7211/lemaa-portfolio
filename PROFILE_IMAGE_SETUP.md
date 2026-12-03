# Profile Photo Setup

## Where to Save the Profile Photo

Your profile photo from the About section should be placed at:

```
c:\Xampp\htdocs\lemaa-porfolio\assets\images\profile.jpg
```

## How to Add the Profile Photo

1. **Save the image file**
   - Right-click on the profile photo you have
   - Select "Save image as..."
   - Navigate to: `c:\Xampp\htdocs\lemaa-porfolio\assets\images\`
   - Name it exactly: `profile.jpg`
   - Make sure it's in JPG format

2. **Refresh your browser**
   - Go to the About page: `http://localhost/lemaa-porfolio/public/about.html`
   - Hard refresh: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)
   - The profile photo will now appear on the left side of the profile section

## Where the Profile Photo Appears

The profile photo is displayed in two locations:

1. **About Page** - Large profile photo next to the professional profile text
2. **Hero Slideshow** - (Optional) Can be added to the home page slideshow

## Photo Requirements

- **Format**: JPG
- **Size**: Should be a portrait-oriented photo (4:3 or 1:1 ratio)
- **Recommended dimensions**: 400x500px or larger
- **File size**: Aim for under 200KB for fast loading

## File Structure

```
lemaa-porfolio/
└── assets/
    └── images/
        ├── profile.jpg          ← Your profile photo
        ├── slide1.jpg
        ├── slide2.jpg
        ├── slide3.jpg
        ├── slide4.jpg
        ├── uon.jpg
        └── kabarak.jpg
```

## Styling Notes

The profile photo will display with:
- Rounded corners (16px border-radius)
- Subtle blue shadow
- Light blue border
- Responsive sizing (fits different screen sizes)
- Perfect square aspect ratio on desktop, flexible on mobile

## Troubleshooting

If the photo doesn't appear:
1. Check that the filename is exactly `profile.jpg`
2. Verify it's in the correct directory: `assets/images/`
3. Hard refresh your browser (Ctrl+F5)
4. Check browser console for any errors (F12 → Console tab)
5. Make sure the file is a valid JPG image

## Alternative: Use from URL

If you want to use a photo from a URL instead, you can change the image source in `about.html` from:
```html
<img src="../assets/images/profile.jpg" alt="Lemayian Shadrach - Professional Portrait">
```

To:
```html
<img src="https://your-image-url-here.jpg" alt="Lemayian Shadrach - Professional Portrait">
```

---

**Once saved, refresh the About page to see your profile photo displayed prominently!**
