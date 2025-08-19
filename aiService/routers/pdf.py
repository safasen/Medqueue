from fastapi import APIRouter, UploadFile, File
from services.pdf_extract import extract_text_from_pdf

router = APIRouter(prefix="/pdf", tags=["pdf"])

@router.post("/extract")
async def extract_pdf(file: UploadFile = File(...)):
    content = await file.read()
    text = extract_text_from_pdf(content)
    return {"text": text}