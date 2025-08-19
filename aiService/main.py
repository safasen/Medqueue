from difflib import get_close_matches
import re
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import requests
from routers import pdf

app = FastAPI()
app.include_router(pdf.router)
#readme

# OLLAMA_API_URL = "http://localhost:11434/api/generate"

# class SymptomInput(BaseModel):
#     symptoms: str


# # List of known medical specialties
# SPECIALTIES = [
#     "Cardiology", "Neurology", "Dermatology", "General Medicine",
#     "Internal Medicine", "Family Medicine", "Pediatrics", "Psychiatry",
#     "Oncology", "Orthopedics", "Gastroenterology", "Endocrinology",
#     "Pulmonology", "Rheumatology", "Nephrology", "Ophthalmology",
#     "ENT", "Urology", "Emergency Medicine", "Radiology", "Surgery",
#     "Primary Care", "Urgent Care", "Obstetrics and Gynecology"
# ]

# def match_specialty(raw_text: str) -> str:
#     # Try to find the closest match from the SPECIALTIES list
#     matches = get_close_matches(raw_text, SPECIALTIES, n=1, cutoff=0.4)
#     return matches[0] if matches else "Unknown"

# def parse_result(result: str):

#     # Extract urgency using regex
#     urgency_match = re.search(r'Urgency:\s*(.+)', result)
#     urgency = urgency_match.group(1).strip() if urgency_match else "Unknown"

#     # Extract department section and match best-known specialty
#     dept_match = re.search(r'(Speciality|Specialty):\s*(.+)', result, re.IGNORECASE)
#     department_raw = dept_match.group(2).strip() if dept_match else ""
    
#     # We'll match only the first part (before 'or') if there are multiple
#     first_dept = department_raw.split("or")[0].strip()
#     best_match = match_specialty(first_dept)
    
#     if best_match == "Unknown":
#         speciality = first_dept
#     else:
#         speciality = best_match
    
#     return {
#         "Urgency": urgency,
#         "Speciality": speciality
#     }

# @app.post("/triage")
# async def triage(input: SymptomInput):
#     payload = {
#         "model": "mistral",
#         "prompt": f"Classify the urgency and speciality of doctor for this symptom: {input.symptoms}. Give the response in the form Urgency: ... and Speciality: ... only",
#         "stream": False
#     }

#     try:
#         response = requests.post(OLLAMA_API_URL, json=payload)
#         response.raise_for_status()
#         data = response.json()
#         result = data["response"].strip()
#         return parse_result(result)
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")


