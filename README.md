# Raphael & Jemimah — Lobola Day Celebration RSVP Website

A responsive static RSVP website for **Raphael Chitambira & Jemimah Kandemiiri's Lobola Day Celebration** (Saturday, 13 February 2027).

## Quick Setup

1. Open `config.js`.
2. Paste your Google Form URL into `googleFormUrl`:
   ```js
   googleFormUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
   ```
   The website will automatically embed the Google Form directly in the RSVP section and wire up the **Open RSVP Form in New Tab** fallback button.
3. *(Optional)* Once you finalize an RSVP deadline, set `rsvpDeadline` in `config.js`:
   ```js
   rsvpDeadline: "Friday, 15 January 2027",
   ```

## Deploying

Because this is a plain HTML/CSS/JavaScript site with zero build steps, you can host it for free in under a minute:
- **Netlify Drop**: Drag and drop the `lobola-day-rsvp` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel / GitHub Pages**: Push the folder to a repository and enable Pages or connect to Vercel.
