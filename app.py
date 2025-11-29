from flask import Flask, render_template, request, jsonify # type: ignore
import mysql.connector # type: ignore
import hashlib

app = Flask(__name__)

# --- MySQL connection ---
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="9850780278om",
    database="chatbot_db"
)
cursor = db.cursor()

# --- Create table if not exists ---
cursor.execute("""
CREATE TABLE IF NOT EXISTS responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question TEXT,
    answer TEXT,
    hash VARCHAR(64) UNIQUE
)
""")
db.commit()

# --- Insert or update response ---
def upsert_response(question: str, answer: str):
    normalized = question.strip().lower()
    h = hashlib.sha256(normalized.encode()).hexdigest()
    cursor.execute("SELECT id FROM responses WHERE hash = %s", (h,))
    if cursor.fetchone():
        cursor.execute("UPDATE responses SET question=%s, answer=%s WHERE hash=%s", (question, answer, h))
    else:
        cursor.execute("INSERT INTO responses (question, answer, hash) VALUES (%s, %s, %s)", (question, answer, h))
    db.commit()

# --- Basic answer lookup ---
def get_answer(user_input: str) -> str:
    normalized = user_input.strip().lower()
    h = hashlib.sha256(normalized.encode()).hexdigest()

    # 1. Exact hash match
    cursor.execute("SELECT answer FROM responses WHERE hash = %s", (h,))
    result = cursor.fetchone()
    if result:
        return result[0]

    # 2. Fallback LIKE match
    cursor.execute("SELECT answer FROM responses WHERE question LIKE %s", ("%" + user_input + "%",))
    result = cursor.fetchone()
    if result:
        return result[0]

    return "I'm still learning. Try asking about cloud, Docker, React..."

# --- Routes ---
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(force=True) or {}
    message = data.get("message", "")
    answer = get_answer(message)
    return jsonify({"answer": answer})

@app.route("/teach", methods=["POST"])
def teach():
    data = request.get_json(force=True) or {}
    question = data.get("question", "").strip()
    answer = data.get("answer", "").strip()
    if question and answer:
        upsert_response(question, answer)
        return jsonify({"status": "success"})
    return jsonify({"status": "error", "message": "Missing question or answer"})

if __name__ == "__main__":
    app.run(debug=True)