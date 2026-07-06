# Bhavadharani M — Portfolio (React + Python)

A developer portfolio with a terminal/dashboard theme. React frontend,
Flask + scikit-learn backend powering the "Ask my portfolio" chat widget.

## Folder structure
```
portfolio/
  frontend/   -> React app (Vite)
  backend/    -> Flask API (TF-IDF based Q&A chatbot)
```

## Run the backend
```
cd backend
pip install -r requirements.txt
python app.py
```
Runs on http://localhost:5000

## Run the frontend
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173 (Vite will print the exact URL)

## Deploy later
- Frontend: Vercel / Netlify (run `npm run build`, deploy the `dist/` folder)
- Backend: Render / Railway (free tier works fine for a Flask app like this)
- Update `API_URL` in `frontend/src/App.jsx` to your deployed backend URL once live.

## What to customize before publishing
- Add your real GitHub/LinkedIn project links inside `App.jsx`
- Swap `src/assets/profile.jpg` for a higher-res headshot if you have one
- Add a resume PDF download link in the Contact section
