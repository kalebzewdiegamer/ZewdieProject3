GRINNELL OPEN CAMPUS — ONLINE BUILD

What's included
- Multiplayer server using Socket.IO. Players connected to the same deployed URL see one another move.
- Uploaded MP3 soundtrack wired into the in-game Sound toggle.
- New central Springer Field area and a small "leezy" sign.
- Press E near a building to enter a furnished 3D exploration room; press E near the EXIT sign to return.
- Existing Mog Royale gameplay and campus approximation retained.

Run locally
1. Install Node.js 18 or newer.
2. Open a terminal in this folder.
3. Run: npm install
4. Run: npm start
5. Visit http://localhost:3000

Publish a shareable teammate link
1. Create a free web service on Render (render.com) and connect this folder as a Git repository.
2. Render detects render.yaml. It runs npm install and npm start.
3. When deployment finishes, copy the HTTPS service URL and send it to teammates.
4. Everyone opens the same URL and clicks Enter the royale. Multiplayer state is shared while the server is running.

Important
I cannot deploy this to a public host or mint a live internet URL from this chat because that requires access to a hosting account. This folder is deployment-ready; the URL is created by Render after you deploy it.
The multiplayer server currently synchronizes player positions and names. Mog battles, loot, scores, and world discoveries remain client-side rather than authoritative/shared.
The campus is an approximate fan-made 3D interpretation. Interior spaces are generic exploratory rooms, not verified architectural replicas.
