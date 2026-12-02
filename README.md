# To-Do List

## Run the application

The frontend and API run as separate services. Start both in separate terminals.

1. Configure MongoDB in `backend/.env`:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

2. Start the backend:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

   Wait until the terminal reports that MongoDB connected and the server is
   running at `http://localhost:5000`.

3. In a second terminal, start the frontend from the project root:

   ```powershell
   npm install
   npm run dev
   ```

Open the local URL printed by Vite. Tasks are saved through the backend API, so
the backend and MongoDB must be available when adding tasks.
