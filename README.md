# ALONE. — Starter Prototype

A mobile-friendly front-end prototype for the ALONE. 21+ social hangout concept.

## Run it

1. Unzip the folder.
2. Open `index.html` in Chrome, Safari, Firefox, or Edge.
3. Check the 21+ confirmation box to enter.
4. Pick a room, change your display name, and send demo messages.

No installation, account, server, or paid subscription is needed to try this prototype.

## What works

- Responsive mobile-first interface
- 21+ self-confirmation entry screen
- Eight sample public room cards
- Switch between rooms
- Local demo text messaging
- Display-name editing saved in the browser
- Text / voice / video mode selector (voice and video are clearly marked as coming later)

## Important limitations

This is a **front-end demo**, not a launched social network:
- Messages are stored only in the current browser session and are not shared with other users.
- The online counts and room messages are sample content, not real people.
- The age checkbox is not age verification.
- Voice/video calls, real accounts, moderation tools, reporting, blocking, and a server database are not implemented.
- Do not use this prototype to collect personal information or represent it as a live 21+ service.

## Next development steps

1. Add a backend (for example, Supabase) for authentication, database, and realtime chat.
2. Add real age assurance / verification and a clear privacy policy.
3. Build reporting, blocking, moderation, rate limits, and abuse response before opening public rooms.
4. Add voice/video using a suitable real-time communications provider.
5. Test with a small invited adult community, then prepare app-store compliance and release.

## Project files

- `index.html` — app structure
- `styles.css` — visual design and responsive layout
- `app.js` — room switching, demo chat, profile interactions
