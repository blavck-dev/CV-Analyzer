import os
import joblib
from flask import Flask, request, jsonify
from flask_cors import CORS
from PyPDF2 import PdfReader
import docx

# إعداد Flask
app = Flask(__name__)
CORS(app)

# تحميل النموذج والمحول
MODEL_PATH = os.path.join("Database", "resume_classifier.pkl")
VECTORIZER_PATH = os.path.join("Database", "tfidf_vectorizer.pkl")

if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):
    raise FileNotFoundError("الملفات المطلوبة غير موجودة في المسار المحدد.")

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)

# تحديد مسار تخزين الملفات
UPLOAD_FOLDER = 'uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# دالة تنظيف النصوص
def clean_text(text):
    return text.lower().strip()

# دالة استخراج النص من PDF
def extract_text_from_pdf(file_path):
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text
    return text

# دالة استخراج النص من DOCX
def extract_text_from_docx(file_path):
    doc = docx.Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])

# دالة حساب درجة السيرة الذاتية (نموذج عشوائي مؤقت)
def calculate_resume_score(text):
    return min(100, max(50, len(text) % 100))  # توليد قيمة بين 50 و 100

@app.route("/upload", methods=["POST"])
def upload_file():
    if 'resume' not in request.files:
        return jsonify({"error": "No file part"}), 400

    file = request.files['resume']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    # حفظ الملف
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
    file.save(file_path)

    # استخراج النص
    if file.filename.endswith('.pdf'):
        resume_text = extract_text_from_pdf(file_path)
    elif file.filename.endswith('.docx'):
        resume_text = extract_text_from_docx(file_path)
    else:
        return jsonify({"error": "Unsupported file type"}), 400

    # تنظيف النص وتحليله
    cleaned_text = clean_text(resume_text)
    transformed_text = vectorizer.transform([cleaned_text])
    predicted_category = model.predict(transformed_text)[0]

    # حساب درجة السيرة الذاتية
    score = calculate_resume_score(resume_text)

    return jsonify({
        "message": "File uploaded and analyzed successfully",
        "filename": file.filename,
        "category": predicted_category,
        "score": score
    })

# التعامل مع الأخطاء بشكل JSON
@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "Endpoint not found"}), 404

if __name__ == "__main__":
    app.run(debug=True, port=5000)
