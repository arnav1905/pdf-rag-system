
import fitz  # PyMuPDF


def extract_text_from_pdf(pdf_content: bytes):

    try:
        # Open PDF from memory
        pdf_document = fitz.open(
            stream=pdf_content,
            filetype="pdf"
        )

        extracted_pages = []

        # Extract text page by page
        for page_number, page in enumerate(pdf_document, start=1):

            page_text = page.get_text("text").strip()

            if page_text:
                extracted_pages.append({
                    "page_number": page_number,
                    "text": page_text
                })

        pdf_document.close()

        if not extracted_pages:
            raise ValueError(
                "No extractable text found in the PDF."
            )

        return extracted_pages

    except fitz.FileDataError:
        raise ValueError("Invalid or corrupted PDF file.")

    except Exception as e:
        raise ValueError(f"PDF extraction failed: {str(e)}")
