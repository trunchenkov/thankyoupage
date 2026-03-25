# MyPulse Thank You Page

A standalone thank you page for MyPulse demo bookings with a modern, responsive design.

## Features

- ✅ Modern gradient background with animated effects
- ✅ Responsive design for mobile and desktop
- ✅ Clickable MyPulse logo linking to homepage
- ✅ Success confirmation message
- ✅ Two clear call-to-action buttons
- ✅ Google Tag Manager integration
- ✅ Clean footer with legal links
- ✅ Smooth fade-in animations

## Project Structure

```
thankyou-page/
├── index.html              # Main thank you page
├── assets/
│   ├── img/
│   │   └── mypulse_logo.svg
│   ├── css/               # (Reserved for future use)
│   └── js/                # (Reserved for future use)
├── README.md
└── .gitignore
```

## Usage

### Local Development

Simply open `index.html` in your browser:

```bash
open index.html
```

Or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server)
npx http-server
```

Then visit: `http://localhost:8000`

### Deployment

This is a static HTML page that can be deployed anywhere:

- **Netlify**: Drag and drop the folder
- **Vercel**: Deploy with `vercel`
- **GitHub Pages**: Push to a repository and enable Pages
- **Any web server**: Upload via FTP/SSH

### Integration

Redirect users to this page after successful form submission:

```javascript
// After successful booking
window.location.href = 'https://yourdomain.com/thankyou-page/';
```

Or use it as an iframe:

```html
<iframe src="https://yourdomain.com/thankyou-page/" width="100%" height="600"></iframe>
```

## Customization

### Update Brand Colors

Edit the CSS variables in `index.html`:

```css
:root {
    --primary-color: #6A3EEA;    /* Main brand color */
    --secondary-color: #00C4B4;   /* Success/accent color */
    --accent-color: #1B1B1F;      /* Text color */
}
```

### Update Links

Change the button URLs:

- **Return to MyPulse Home**: Line 310 - Update `href="https://www.mypulse.pro/"`
- **Connect Your Store**: Line 311 - Update `href="https://www.mypulse.pro/register"`

### Update Messages

Edit the confirmation message (lines 307-309):

```html
<p class="thank-you-message">
    Your custom message here.<br>
    Additional information line.
</p>
```

## Google Tag Manager

The page includes Google Tag Manager with ID: `GTM-T3FHDLTK`

To use your own GTM:
1. Find both GTM script tags (lines 7-12 and 286-288)
2. Replace `GTM-T3FHDLTK` with your GTM ID

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 MyPulse Sdn. Bhd.

---

**Need help?** Contact the MyPulse team at [https://www.mypulse.pro/](https://www.mypulse.pro/)
