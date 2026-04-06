# MyPulse Thank You Page

A standalone thank you page for MyPulse demo bookings with modern, responsive design and comprehensive UTM tracking.

## Features

- ✅ Modern gradient background with animated effects
- ✅ Responsive design for mobile and desktop
- ✅ Clickable MyPulse logo linking to homepage
- ✅ Success confirmation message
- ✅ Two clear call-to-action buttons
- ✅ **Full UTM parameter tracking with multiple fallback methods**
- ✅ **Google Tag Manager integration with UTM data**
- ✅ Clean footer with legal links
- ✅ Smooth fade-in animations

## Project Structure

```
thankyou-page/
├── index.html              # Main thank you page with UTM tracking
├── utm-tracker.js          # Universal UTM tracking script
├── assets/
│   └── img/
│       └── mypulse_logo.svg
├── README.md
├── package.json
└── .gitignore
```

## UTM Tracking

### How It Works

The thank you page captures UTM parameters from three sources (in priority order):

1. **URL Parameters** - Direct visit with UTM
2. **sessionStorage** - From previous page navigation
3. **localStorage** - From booking data

### UTM Features

- **Automatic Capture**: Detects UTM from multiple sources
- **Session Persistence**: UTM saved across pages in same tab
- **GTM Integration**: Automatically pushes to dataLayer
- **Console Debugging**: Color-coded messages for verification
- **Fallback Methods**: Multiple ways to ensure UTM is never lost

### Example URLs

```bash
# With UTM parameters
https://yourdomain.com/thankyou-page/?utm_source=google&utm_medium=cpc&utm_campaign=demo_jan2026

# Without UTM (will retrieve from session/storage)
https://yourdomain.com/thankyou-page/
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

# Using npm script
npm start
```

Then visit: `http://localhost:8000`

### Testing UTM Tracking

**Test with UTM parameters:**
```bash
http://localhost:8000/?utm_source=facebook&utm_medium=paid&utm_campaign=spring2026
```

**Check browser console for:**
- ✅ Green message: "📊 UTM TRACKING ACTIVE ON THANK YOU PAGE"
- ✅ UTM parameters table
- ✅ "✅ UTM pushed to GTM dataLayer"

**Verify in console:**
```javascript
// Check sessionStorage
sessionStorage.getItem('utm_params')

// Check if saved
JSON.parse(sessionStorage.getItem('utm_params'))
```

## Deployment

This is a static HTML page that can be deployed anywhere:

- **Netlify**: Drag and drop the folder
- **Vercel**: Deploy with `vercel`
- **GitHub Pages**: Push to a repository and enable Pages
- **AWS S3**: Upload as static website
- **Any web server**: Upload via FTP/SSH

## Integration

### Method 1: Direct Redirect
Redirect users after successful booking:

```javascript
// After successful booking
const utmParams = new URLSearchParams();
if (utm_source) utmParams.append('utm_source', utm_source);
if (utm_medium) utmParams.append('utm_medium', utm_medium);
if (utm_campaign) utmParams.append('utm_campaign', utm_campaign);

const redirectUrl = utmParams.toString() 
    ? `thankyoupage.html?${utmParams.toString()}`
    : 'thankyoupage.html';

window.location.href = redirectUrl;
```

### Method 2: Iframe Embed
```html
<iframe src="https://yourdomain.com/thankyou-page/" width="100%" height="600"></iframe>
```

### Method 3: Automatic UTM Tracking
The page automatically retrieves UTM from:
- sessionStorage (if coming from another page)
- localStorage (if saved during booking)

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

Change the button URLs in `index.html`:

- **Return to MyPulse Home**: Line ~299 - Update `href="https://www.mypulse.pro/"`
- **Connect Your Store**: Line ~300 - Update `href="https://www.mypulse.pro/register"`

### Update Messages

Edit the confirmation message (lines ~294-297):

```html
<p class="thank-you-message">
    Your custom message here.<br>
    Additional information line.
</p>
```

## Google Tag Manager

The page includes Google Tag Manager with ID: `GTM-T3FHDLTK`

### UTM Data in GTM

When UTM parameters are present, the page automatically pushes to dataLayer:

```javascript
{
  event: 'thank_you_page_view',
  utm_source: 'google',
  utm_medium: 'cpc',
  utm_campaign: 'demo_jan2026'
}
```

### Setup GTM Variables

1. Create Data Layer Variables for:
   - `utm_source`
   - `utm_medium`
   - `utm_campaign`

2. Create Trigger:
   - Type: Custom Event
   - Event name: `thank_you_page_view`

3. Use in Tags:
   - Google Ads conversion tracking
   - Google Analytics events
   - Facebook Pixel
   - Other marketing platforms

### Change GTM ID

To use your own GTM:
1. Find both GTM script tags (lines ~8 and ~273)
2. Replace `GTM-T3FHDLTK` with your GTM ID

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### UTM Not Showing?
- Check if UTM was in original landing URL
- Verify sessionStorage hasn't been cleared
- Check browser console for error messages
- Ensure `utm-tracker.js` is loading

### Clear Test Data
```javascript
// In browser console:
sessionStorage.clear()
localStorage.clear()
location.reload()
```

### Debug UTM Tracking
```javascript
// Check what's stored
console.log('sessionStorage:', sessionStorage.getItem('utm_params'))
console.log('localStorage:', localStorage.getItem('myPulseBooking'))

// Check dataLayer
console.log('dataLayer:', dataLayer)
```

## Dependencies

- None! Pure HTML, CSS, and JavaScript
- Google Fonts (Inter) - loaded from CDN
- utm-tracker.js (included in project)

## License

© 2026 MyPulse Sdn. Bhd.

---

**Need help?** Contact the MyPulse team at [https://www.mypulse.pro/](https://www.mypulse.pro/)

## Version History

### v2.0.0 - Current
- ✅ Added comprehensive UTM tracking
- ✅ Multiple fallback methods for UTM capture
- ✅ Google Tag Manager integration
- ✅ Session and localStorage persistence
- ✅ Enhanced console debugging

### v1.0.0
- Initial release with basic thank you page
- Responsive design
- Two CTA buttons
