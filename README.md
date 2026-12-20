# ABILASHA M - Personal Portfolio

Frontend: HTML, CSS, JavaScript. Backend: Node.js + Express. Database: MySQL.

## Run on your laptop
1. Install Node.js and MySQL.
2. Run the SQL in `schema.sql` (MySQL Workbench or `mysql -u root -p < schema.sql`).
3. Copy `.env.example` to `.env` and put your MySQL password in it.
4. In this folder run:
   npm install
   npm start
5. Open http://localhost:3000

## What each file does
- `server.js`: Express server. `GET /api/projects` reads projects from MySQL. `POST /api/contact` saves contact messages.
- `schema.sql`: creates the `projects` and `messages` tables and adds your three projects.
- `public/`: the website (index.html, style.css, script.js, Resume.pdf).

If the API is not reachable, the page shows the same three projects from a built-in copy, so it never looks empty.

## Deploy
Because the site needs a server and a MySQL database, deploy it as one app:
1. Put this folder on GitHub.
2. Create a hosted MySQL database (for example Aiven or TiDB Cloud free tier) and run `schema.sql` on it.
3. Create a Web Service on Render from your GitHub repo. Build command: `npm install`. Start command: `npm start`.
4. Add DB_HOST, DB_USER, DB_PASSWORD, DB_NAME (and DB_PORT if your host gives one) as environment variables on Render.
5. Render gives you a live link. Netlify or Vercel can host only the `public/` folder, but then the API calls need the Render link in `script.js`.
