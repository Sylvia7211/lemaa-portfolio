# Lemayian Shadrach Professional Portfolio

A clean, responsive professional portfolio website for Lemayian Shadrach—Kenyan MBChB student (University of Nairobi), BPharm student (Kabarak University), health innovator, community advocate and writer based in Narok County, Kenya.

## About the Project

This portfolio showcases:
- **Academic Journey**: Medical and pharmaceutical education at top Kenyan institutions
- **Professional Identity**: Health innovator and community advocate with clear purpose
- **Leadership**: Active roles in student organizations and professional bodies
- **Impact**: Community service and health innovation initiatives
- **Writing**: Published works reflecting on medicine, pharmacy and healthcare

The site is designed to build credibility with scholarship panels, admissions committees, research supervisors, collaborators and community partners.

## Project Structure

```
lemaa-porfolio/
├── assets/
│   ├── css/
│   │   └── styles.css          # All styles (no inline CSS)
│   ├── js/
│   │   └── main.js             # Vanilla JavaScript (no frameworks)
│   └── images/
│       └── profile.jpg         # Optional profile photo
├── components/
│   ├── header.html             # Sticky navigation with mobile menu
│   └── footer.html             # Contact and quote footer
├── public/
│   ├── index.html              # Home page
│   ├── about.html              # About & values
│   ├── education.html          # Academic journey
│   ├── certifications.html     # Awards & recognition
│   ├── leadership.html         # Leadership roles & service
│   └── contact.html            # Contact & collaboration
└── README.md                    # This file
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties (variables), Grid, Flexbox, mobile-first responsive design
- **JavaScript**: Vanilla JS, no frameworks or build tools
- **Fonts**: Google Fonts (Plus Jakarta Sans for headings, Inter for body)
- **No external dependencies**: Static site, runs locally with a simple HTTP server

## How to Run

### Option 1: VS Code Live Server
1. Install the Live Server extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. Browser opens automatically at `http://localhost:5500`

### Option 2: Python HTTP Server
```bash
cd c:\Xampp\htdocs\lemaa-porfolio\public
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 3: Node.js HTTP Server
```bash
cd c:\Xampp\htdocs\lemaa-porfolio\public
npx http-server
```

## Important Notes

- **Do not open files directly**: Double-clicking HTML files will not load the header and footer components (they are loaded dynamically via JavaScript). Always use a local server.
- **Profile Image**: If `assets/images/profile.jpg` exists, it displays in a circular frame on the home page. Otherwise, initials "LS" display in a blue circle.
- **Mobile Responsive**: Fully responsive from 375px (mobile) to 1440px (ultra-wide)
- **Accessibility**: Skip-to-content link, semantic HTML, keyboard navigation, focus outlines, reduced motion support

## Color System

All colors come from CSS variables defined at the top of `styles.css`:

```css
--brand-50: #f0f9ff   (lightest)
--brand-500: #0ea5e9  (primary)
--brand-700: #0369a1  (button default)
--brand-950: #082f49  (darkest, footer)
--text: #334155       (body text)
--muted: #64748b      (secondary text)
```

No hex values are hard-coded elsewhere in the CSS—all colors use these variables.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Content Philosophy

All text and content comes directly from Lemayian's professional portfolio document. No facts, numbers, dates or achievements are invented. The site presents his authentic journey and accomplishments.

## Page Overview

### Home (`index.html`)
- Hero section with gradient background
- Isaiah 60:22 quote band
- At-a-glance cards (degrees, passion, award)
- Four focus areas (interconnected professional pillars)
- Leadership preview (3 selected roles)
- Books preview
- CTA band

### About (`about.html`)
- Professional profile
- Academic timeline
- Medicine & Surgery focus
- Pharmacy perspective
- Health innovation & research
- Guiding values
- Writing & publishing section

### Education (`education.html`)
- Current studies (MBChB & BPharm)
- Complete academic timeline
- Integrated approach to healthcare
- Scholarships & international exposure
- Learning philosophy

### Certifications (`certifications.html`)
- Major awards & recognition
- 2018 Kenya Spelling Bee Championship silver medal
- Academic & professional recognition
- Professional affiliations (PSK, MSAKE, PPB, KEPHSHA)
- International engagement

### Leadership (`leadership.html`)
- All leadership roles (6 positions)
- Strengthened competencies
- Community impact initiatives
- Leadership philosophy
- Young Health Innovators Kenya detail

### Contact (`contact.html`)
- Contact information (email, phone, location)
- Quick connect buttons
- Reasons to connect (6 categories)
- Professional values
- Response time commitment

## Customization

To customize the portfolio:

1. **Colors**: Edit the `:root` CSS variables in `styles.css`
2. **Content**: Edit HTML files in the `public/` folder
3. **Fonts**: Change `@import` URLs in `styles.css` (or system fonts)
4. **Navigation**: Update links in `components/header.html` and `components/footer.html`

## Deployment

To deploy this portfolio:

1. Upload all files to your web host maintaining the folder structure
2. Ensure `.htaccess` or server configuration serves `index.html` for directory requests
3. Update the component paths if served from a subdirectory

## Contact

**Lemayian Shadrach**
- Email: lemayianshadrach@gmail.com
- Phone: 0118 883867
- Location: Narok County, Kenya

---

**Quote**: "When the time is right, I, the LORD, will make it happen." — Isaiah 60:22
