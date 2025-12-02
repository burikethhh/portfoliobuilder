# Portfolio Builder v2.0 🚀

A powerful, **Canva-style** portfolio builder with **304 professional templates**, auto-save, advanced customization, accessibility features, and innovative navigation styling options. Create stunning portfolios with zero coding required!

## ✨ New in v2.0

- 🎯 **304 Total Templates** - 38 base + 266 generated + 15 premium hand-crafted
- 💾 **Auto-Save System** - Automatic localStorage backup every 30 seconds
- ♿ **Enhanced Accessibility** - ARIA labels, keyboard navigation, focus management
- 🎨 **Form Validation** - Real-time validation with helpful error messages
- ⚡ **Performance Optimized** - Debounced updates, lazy loading, efficient rendering
- 🔔 **Smart Notifications** - Beautiful toast notifications for user feedback
- ⌨️ **Keyboard Shortcuts** - Ctrl+S to save, Ctrl+E to export, ESC to close
- 🛡️ **Error Handling** - Graceful error recovery and user-friendly messages
- 🔄 **Loading States** - Professional loading indicators and progress bars
- 🔒 **Security Enhanced** - DEBUG_MODE disabled, error logging, input validation

## 📊 Template Library Overview

### **304 Total Templates**
- **38 Base Templates** - Hand-crafted professional designs
- **266 Generated Variations** - Each base with 6+ navigation styles
- **15 Premium Templates** - Zero-error, quality-focused designs

### **Template Categories**
- **Modern & Minimal** (8) - Clean, contemporary designs
- **Creative & Artistic** (10) - Bold, expressive aesthetics
- **Tech & Futuristic** (11) - Cyberpunk, neon, particle effects
- **Glass & Modern Effects** (5) - Glassmorphism, neumorphic
- **Professional** (4) - Corporate, portfolio grids

### **Navigation Variations**
Every template available with:
- Hamburger Menu (mobile-friendly)
- Fixed Transparent (blur effect)
- Fixed Solid (high contrast)
- Sidebar (vertical navigation)
- Minimal (ultra-clean)
- Centered (modern alignment)

## ✨ Core Features

### Canva-Style Interface
- 💜 **Modern Gradient Header** - Purple to violet gradient
- 📑 **Tabbed Sidebar** - Templates, Customize, Content, Export
- 🃏 **Template Cards** - Hover effects with smooth animations
- 🎨 **Color Pickers** - Visual preview with hex input support
- ⚡ **Real-Time Preview** - Instant iframe updates
- 🔍 **Search & Filter** - 304 templates, easily searchable
- 📱 **Device Preview** - Desktop, Tablet (768px), Mobile (375px)

### Professional
18. **Professional** - Corporate style with solid navigation
19. **Minimal Zen** - Japanese-inspired minimalism
20. **Portfolio Grid** - Masonry grid with side navigation

## 🧭 Navigation Customization System

### 6 Navigation Styles
Each template has a unique navigation style pre-configured, but you can customize any template with any style:

1. **Default** - Standard navigation bar with simple styling
2. **Fixed Transparent** - Sticky top nav with glass effect and blur
3. **Fixed Solid** - Sticky top nav with solid background
4. **Side** - Vertical sidebar navigation (250px width)
5. **Minimal** - Transparent nav with no background
6. **Centered** - Center-aligned navigation items

### Navigation Controls
- 🎨 **Background Color** - Full color picker with hex input
- 🔤 **Text Color** - Customize nav text and link colors
- 🌫️ **Opacity Slider** - 0-100% transparency control
- ✨ **Backdrop Blur** - Toggle blur effect on/off

### Template Navigation Defaults
Each template automatically applies its optimal navigation style:
- **modern**: Fixed transparent (95% opacity, blur ✓)
- **minimal**: Minimal transparent
- **creative**: Centered (90% opacity, blur ✓)
- **professional**: Fixed solid black
- **dark-cyber**: Fixed solid dark with cyan text
- **glass-morph**: Fixed transparent (20% opacity, blur ✓)
- **neon-dreams**: Fixed solid dark with pink text
- **retro-wave**: Fixed solid purple
- **particle-bg**: Fixed transparent dark (80% opacity, blur ✓)
- **portfolio-grid**: Side navigation with primary color
- **3d-parallax**: Fixed transparent dark (80% opacity, blur ✓)
- _...and 9 more unique configurations!_

## ⚡ Key Features

### Canva-Style Interface
- 💜 **Modern gradient header** - Purple to violet gradient
- 📑 **Tabbed sidebar** - Templates, Customize, Content, Export
- 🃏 **Template cards** - Hover effects with lift animation
- 🎨 **Color pickers** - Visual color preview boxes
- ⚡ **Real-time preview** - Instant updates in iframe
- 🔍 **Template search** - Real-time filtering
- 🏷️ **Category filters** - All, Modern, Creative, Professional

### Content Management
- **Personal Information** - Name, title, bio, contact
- **Profile Picture** - Upload or use placeholder
- **Skills Display** - Showcase your expertise
- **Projects Showcase** - Feature your best work
- **Social Links** - LinkedIn, GitHub, Twitter, website
- **Contact Information** - Email, phone, location

### Design Customization
- **Colors** - Primary, secondary, background, text
- **Typography** - 10 professional font families
- **Border Radius** - 0-50px slider control
- **Animation Styles** - Fade, slide, bounce options
- **Dark Mode** - Toggle light/dark theme
- **Navigation** - 6 styles with full customization

### Export & Save
- **Export HTML** - Download complete portfolio
- **Self-contained** - No external dependencies
- **PHP Backend** - Optional save/load functionality

### 🎯 Customization Options

#### Design Customization
- Primary and secondary color selection
- Background and text color customization
- Font family selection (Inter, Roboto, Poppins, Montserrat, Playfair Display)
- Animation style options (Fade, Slide, Zoom, Bounce)
- Border radius adjustment

#### Content Customization
- Full name and job title
- Professional bio
- Contact details (Email, Phone, Location)
- Profile picture upload
- Social media links (LinkedIn, GitHub, Twitter, Website)

#### Section Management
- Hero Section
- About Me
- Skills
- Experience
- Projects
- Education
- Contact

## Installation

### Requirements
- Web server (Apache/Nginx)
- PHP 7.4 or higher
- Modern web browser

### Setup Steps

1. **Clone or download** this repository to your web server directory

2. **Set Permissions** (Linux/Mac):
   ```bash
   chmod 755 php/
   chmod 755 assets/uploads/
   mkdir data/
   chmod 755 data/
   ```

3. **Configure PHP** (if needed):
   - Ensure file uploads are enabled in `php.ini`
   - Set appropriate `upload_max_filesize` and `post_max_size`

4. **Access the Application**:
   - Open `index.html` in your web browser
   - Or access via your web server: `http://localhost/portfolio/`

## Usage Guide

### 1. Choose a Template
- Click on the "Templates" tab in the left sidebar
- Select from Modern, Minimal, Creative, or Professional templates
- The preview will update automatically

### 2. Customize Design
- Navigate to the "Customize" tab
- Adjust colors, fonts, and animation styles
- Changes appear in real-time in the preview

### 3. Edit Content
- Go to the "Content" tab
- Fill in your personal information
- Upload your profile picture
- Add social media links

### 4. Manage Sections
- Open the "Sections" tab
- Enable/disable sections as needed
- Edit individual sections by clicking the edit icon

### 5. Preview Responsiveness
- Use the device view buttons (Desktop, Tablet, Mobile) to preview different screen sizes

### 6. Save & Export
- **Save**: Click the "Save" button to save your configuration (requires PHP backend)
- **Export**: Click the "Export" button to download your portfolio as an HTML file

## File Structure

```
portfolio/
├── index.html              # Main builder interface
├── README.md              # This file
├── assets/
│   ├── css/
│   │   └── builder.css    # Builder interface styles
│   ├── js/
│   │   └── builder.js     # Builder application logic
│   ├── images/            # Template preview images
│   └── uploads/           # User uploaded images
├── templates/
│   ├── modern.html        # Modern template
│   ├── minimal.html       # Minimal template
│   ├── creative.html      # Creative template
│   └── professional.html  # Professional template
├── php/
│   ├── save-portfolio.php # Save portfolio data
│   ├── load-portfolio.php # Load saved portfolio
│   └── upload-image.php   # Handle image uploads
└── data/                  # Saved portfolio configurations
```

## Template Features

### Modern Template
- Animated gradient background
- Floating profile image
- Smooth scroll animations
- Timeline for experience
- Card-based project showcase
- Gradient color scheme

### Minimal Template
- Clean typography
- Simple navigation
- Subtle fade-in animations
- Tag-based skills display
- Straightforward layout
- Monochromatic design

### Creative Template
- Dark theme with animated background
- Morphing profile image
- Floating geometric shapes
- Glassmorphism effects
- Bold gradient accents
- Custom cursor effects

### Professional Template
- Corporate color scheme
- Statistics cards
- Dual-column skills layout
- Timeline with detailed experience
- Icon-based project cards
- Structured contact section

## Customization Tips

1. **Color Selection**: Choose colors that complement each other and match your brand
2. **Font Pairing**: Mix and match fonts for headings and body text
3. **Profile Picture**: Use a high-quality, professional photo (recommended: 500x500px or larger)
4. **Content Length**: Keep descriptions concise and impactful
5. **Section Order**: Arrange sections to highlight your strengths first

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technical Details

### Technologies Used
- **HTML5**: Structure and semantics
- **CSS3**: Styling and animations
- **JavaScript (ES6+)**: Application logic
- **PHP**: Backend data handling
- **Font Awesome**: Icons

### Animations
- CSS transitions and transforms
- Keyframe animations
- Intersection Observer API for scroll-triggered animations
- Smooth scrolling

## Troubleshooting

### Preview not loading
- Check browser console for errors
- Ensure all template files exist in the `templates/` directory

### Save functionality not working
- Verify PHP is properly configured on your server
- Check folder permissions for `data/` directory
- Ensure `save-portfolio.php` is accessible

### Image upload fails
- Check `assets/uploads/` directory permissions
- Verify file size is under 5MB
- Ensure file type is JPEG, PNG, GIF, or WebP

## Future Enhancements

- [ ] More template options
- [ ] Drag-and-drop section reordering
- [ ] Custom section creation
- [ ] Theme marketplace
- [ ] Import/export JSON configurations
- [ ] Integration with popular CMS platforms
- [ ] Multi-language support
- [ ] SEO optimization tools
- [ ] Analytics integration
- [ ] Contact form functionality

## License

This project is open source and available for personal and commercial use.

## Credits

- Font Awesome for icons
- Google Fonts for typography
- Placeholder images from placeholder services

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Made with ❤️ for developers and creatives**
