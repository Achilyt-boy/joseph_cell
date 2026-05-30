Joseph Cell — Static Website
============================

This is a plain HTML / CSS / JS version of the Joseph Cell fellowship app.
No build step. No framework. No server required.

How to view locally
-------------------
Just double-click index.html in your file explorer.
(Or right-click → "Open with" → your browser.)

How to host online
------------------
Upload the WHOLE folder to any web host:
  - Netlify Drop  : https://app.netlify.com/drop  (drag-and-drop this folder)
  - GitHub Pages  : push folder to a repo, enable Pages
  - Vercel        : `vercel deploy` inside this folder
  - cPanel / FTP  : upload everything to public_html/

Files
-----
  index.html         Home + Verse of the Day + announcements
  teachings.html     Sermons hub (searchable, modal notes)
  qa.html            Q&A forum (anonymous, upvotes, replies)
  testimonies.html   Praise wall
  admin.html         Leader dashboard (approve Qs, post sermons/announcements)
  assets/styles.css  Design system (navy + gold + white)
  assets/app.js      All interactivity (uses localStorage to persist)

Notes
-----
- Fonts (Inter, Playfair Display) load from Google Fonts.
- Icons (lucide) load from a CDN.
- All user data (questions, testimonies, posts) is stored in the
  visitor's browser via localStorage — there is NO backend.
  Clearing browser data resets everything.

For a real multi-user backend (logins, shared posts, moderation),
the original React version in your Lovable project + Lovable Cloud
is recommended.
