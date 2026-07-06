
from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

app = Flask(__name__)
CORS(app)

# ---- Knowledge base: question patterns -> answer ----
KB = [
    {
        "q": "who are you what do you do what is your role",
        "a": "I'm Bhavadharani M, a Full-Stack Developer working with Python, Django, React.js, and exploring AI/ML. i worked as a Software Engineer Trainee at Smartiapps Technology."
    },
    {
        "q": "what are your skills technical skills tech stack",
        "a": "Languages: Python, JavaScript, SQL. Frameworks: Django, React.js, Angular. AI/ML: Scikit-learn, Pandas,,numpy, Matplotlib, Logistic Regression, Random Forest. Frontend: HTML5, CSS3, Material UI."
    },
    {
        "q": "where do you work current job experience",
        "a": "I work at Smartiapps Technology as a Software Engineer Trainee (Jan 2025 - Nov 2025), building interactive dashboards and analytics tools for a Cricket Analytics platform."
    },
    {
        "q": "tell me about your projects what have you built",
        "a": "Three highlights: Developed a machine learning application that predicts(Scikit-learn) a student's exam marks based on study hours and other academic factors(python+AI/ML+pandas)."
    },
    {
        "q": "churn prediction project machine learning model",
        "a": "I built a customer churn prediction system using Logistic Regression and Random Forest, with full preprocessing, feature engineering, and hyperparameter tuning to improve accuracy."
    },
    {
        "q": "portfolio website project django",
        "a": "Developed an AI-powered healthcare prediction system that analyzes patient medical information and predicts the likelihood of disease or overall health risk(python+flask+groq)."
    },
    {
        "q": "ecommerce flower store project",
        "a": "A responsive e-commerce web app for a flower store with product listings, search/filter, and a shopping cart, focused on clean UI and fast load times."
    },
    {
        "q": "education degree college university qualification",
        "a": "Bachelor of Science in Computer Science from Thiruvalluvar University (2019-2022)."
    },
    {
        "q": "certifications certificates courses",
        "a": "Full-Stack Python Development certification, and  IBM Data Science & AI/ML certification covering Python, Pandas, and Scikit-learn."
    },
    {
        "q": "contact email phone reach hire you",
        "a": "You can reach me at bhavadharanimayavan2003@gmail.com or call 9786465563. I'm based in Chennai, India."
    },
    {
        "q": "hello hi hey",
        "a": "Hi there! Ask me anything about my skills, projects, experience, or education."
    },
]

questions = [item["q"] for item in KB]
vectorizer = TfidfVectorizer()
kb_vectors = vectorizer.fit_transform(questions)


def get_best_answer(user_query: str) -> str:
    user_vec = vectorizer.transform([user_query.lower()])
    sims = cosine_similarity(user_vec, kb_vectors).flatten()
    best_idx = int(np.argmax(sims))
    best_score = sims[best_idx]
    if best_score < 0.12:
        return "I'm not sure about that one — try asking about my skills, projects, experience, education, or how to contact me."
    return KB[best_idx]["a"]


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")
    if not message.strip():
        return jsonify({"reply": "Ask me something about my work!"})
    reply = get_best_answer(message)
    return jsonify({"reply": reply})


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
