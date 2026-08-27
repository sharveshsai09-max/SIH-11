# Setup
1. Install Node.js LTS, Git and PostgreSQL.
2. Create PostgreSQL database `spot`.
3. Backend: copy `.env.example` to `.env`, set `DATABASE_URL`, and optionally `OPENAI_API_KEY`.
4. Run `npm install`, `npx prisma generate`, `npx prisma db push`, then `npm run dev`.
5. Frontend: copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.
6. Open the Vite URL.

## Two laptops
Run the backend on Laptop 2 and bind it to `0.0.0.0`. Find Laptop 2 IPv4 using `ipconfig`. On Laptop 1 set `VITE_API_URL=http://<LAPTOP2-IP>:5000/api`. Allow Node.js through the private-network firewall and keep both machines on the same LAN.
