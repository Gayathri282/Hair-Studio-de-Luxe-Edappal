# Hair Studio de Luxe — Static Website

## 📁 Folder Structure

```
hair-studio-deluxe/
├── index.html           ← Home page
├── services.html        ← Services listing
├── gallery.html         ← Photo gallery with filter
├── about.html           ← About & team
├── contact.html         ← Contact form + map
├── css/
│   └── style.css        ← All styles
├── js/
│   ├── main.js          ← Navbar, scroll, animations
│   ├── gallery.js       ← Gallery category filter
│   └── contact.js       ← Form → WhatsApp redirect
└── assets/
    ├── images/          ← Add your salon photos here
    └── icons/
        └── favicon.svg  ← Browser tab icon
```

## 🖼️ Adding Gallery Photos

Replace the placeholder tiles in `gallery.html` with real `<img>` tags:

```html
<div class="gallery-item" data-cat="hair">
  <img src="assets/images/your-photo.jpg" alt="Haircut result" loading="lazy" />
</div>
```

Add your images to `assets/images/`.

## 🚀 Deploying to GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your site will be live at `https://yourusername.github.io/repo-name/`

## 📞 Contact Details

- Phone/WhatsApp: **+91 90720 33320**
- Location: **Edappal, Kerala**

Update these in each HTML file if they change.

## 🎨 Customisation

- **Colours**: Edit CSS variables at the top of `css/style.css`
- **Fonts**: Change Google Fonts import in each `<head>`
- **Services**: Edit `services.html` to add/remove items
- **Team**: Edit the team cards in `about.html`
