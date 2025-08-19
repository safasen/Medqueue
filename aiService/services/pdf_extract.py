import fitz  # PyMuPDF
from fastapi import HTTPException

def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    if not pdf_bytes:
        raise HTTPException(status_code=400, detail="Upload a file.")
    elif not pdf_bytes.endswith(b'%PDF-'):
        raise HTTPException(status_code=400, detail="Uploaded file is not a valid PDF.")
    elif len(pdf_bytes) == 0:
        raise HTTPException(status_code=400, detail="PDF file is empty.")
    try:
        with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
            if len(doc) == 0:
                raise HTTPException(status_code=400, detail="PDF file has no pages.")
            
            text = [page.get_text() for page in doc]
            return "\n".join(text)
    
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid PDF file or could not extract text.")
