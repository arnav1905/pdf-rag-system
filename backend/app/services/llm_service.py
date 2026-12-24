
from google import genai

from app.core.config import settings


# Initialize Gemini client
client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


LLM_MODEL = "gemini-3.5-flash-lite"


def generate_answer(question: str, context: str):

    prompt = f"""
You are an AI assistant that answers questions
based on the content of an uploaded PDF.

Use only the information provided in the context.

Instructions:
1. Answer the user's question clearly.
2. Do not make up information.
3. If the answer is not available in the context,
   clearly say that the PDF does not contain
   sufficient information.
4. Use simple and understandable language.
5. Organize the answer with bullet points when useful.

PDF CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:
"""

    response = client.models.generate_content(
        model=LLM_MODEL,
        contents=prompt
    )

    return response.text
