from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import PyPDF2
import joblib
import re

app = FastAPI(title="Reassume.ai Engine")

# Allow React to talk to FastAPI (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the AI Pipeline
model = joblib.load('reassume_model.pkl')
vectorizer = joblib.load('reassume_vectorizer.pkl')
encoder = joblib.load('reassume_encoder.pkl')
skill_dictionary = joblib.load('reassume_skill_dict.pkl')

# Simulated Industry Standard Skills for top roles (for the Gap Analysis feature)
industry_standards = {
    "Data Scientist": ["Python", "SQL", "Machine Learning", "Pandas", "Deep Learning", "TensorFlow", "Statistics"],
    "Frontend Developer": ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "TypeScript", "Redux"],
    "Backend Developer": ["Node.js", "Python", "SQL", "Docker", "REST APIs", "AWS", "PostgreSQL"],
    "Full Stack Developer": ["React", "Node.js", "JavaScript", "MongoDB", "Express", "Docker", "AWS"],
    # Fallback default
    "Default": ["Git", "Agile", "Communication", "Problem Solving", "CI/CD"]
}

def extract_skills_from_text(raw_text):
    text_lower = raw_text.lower()
    found_skills = []
    for skill in skill_dictionary:
        if re.search(r'\b' + re.escape(skill) + r'\b', text_lower):
            found_skills.append(skill)
    return found_skills

@app.post("/analyze-resume")
async def analyze_resume(
    file: UploadFile = File(...),
    experience: int = Form(...),
    education: str = Form(...)
):
    try:
        # 1. Read PDF Text
        pdf_reader = PyPDF2.PdfReader(file.file)
        raw_pdf_text = ""
        for page in pdf_reader.pages:
            raw_pdf_text += page.extract_text() + " "

        # 2. Extract structured skills
        extracted_skills_list = extract_skills_from_text(raw_pdf_text)
        extracted_skills_string = ", ".join(extracted_skills_list)
        
        # 3. Predict Role
        X_input = vectorizer.transform([extracted_skills_string]).toarray()
        prediction_num = model.predict(X_input)[0]
        predicted_role = encoder.inverse_transform([prediction_num])[0]
        
        # 4. Get Alt-Career Probabilities
        probabilities = model.predict_proba(X_input)[0]
        prob_dict = {
            encoder.inverse_transform([i])[0]: round(prob * 100, 2) 
            for i, prob in enumerate(probabilities)
        }
        sorted_probs = dict(sorted(prob_dict.items(), key=lambda item: item[1], reverse=True))

        # 5. Skill Gap Analysis
        standard_skills = industry_standards.get(predicted_role, industry_standards["Default"])
        # Convert to lowercase for comparison
        user_skills_lower = [s.lower() for s in extracted_skills_list]
        missing_skills = [skill for skill in standard_skills if skill.lower() not in user_skills_lower]

        # 6. Career Trajectory based on experience
        trajectory = "Mid-Level Professional"
        if experience < 3:
            trajectory = f"Junior/Entry-Level {predicted_role}"
        elif experience > 7:
            trajectory = f"Senior/Lead {predicted_role}"

        # Return Insights
        return {
            "status": "success",
            "extracted_skills": extracted_skills_list,
            "insights": {
                "primary_role": predicted_role,
                "career_trajectory": trajectory,
                "missing_skills": missing_skills,
                "match_probabilities": sorted_probs,
            }
        }
    except Exception as e:
        return {"status": "error", "detail": str(e)}