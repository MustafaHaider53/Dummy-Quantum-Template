from openai import OpenAI
from flask import current_app
from backend.config import Config
import json



def analyze_expense(expense_name: str, amount: float, user_income: float, frequency: str):
    try:
        api_key = current_app.config["OPENAI_API_KEY"]
        client = OpenAI(api_key=api_key)
        prompt = f"""
        As Quantum Edge's Financial Analysis Engine, analyze this expense:
        USER PROFILE:
        - income: ${user_income}/{frequency}
        - Role: Property Investor

        EXPENSE:
        - Name: {expense_name}
        - Amount: ${amount}

        TASKS:
        1. CATEGORIZE: Map to these categories (strictly use only these):
        - House (rent, mortgage, repairs, utilities, maintenance)
        - childcare, groceries, insurance (essential)
        - entertainment, dining_out, hobbies (luxury)
        - other

        2. CLASSIFY:
        - "essential": Critical for living/investing
        - "luxury": Discretionary/non-critical

        3. ADVISE:
        - 1-sentence actionable advice
        - Use Quantum Edge's tone: "Consider...", "Optimize..."
        - Reference housing ratios if applicable

        Respond only in valid JSON with the following keys: category, type, reason, advice
        """

        raw_response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": f'{prompt}'}],
            temperature=0.3
        )

        message_content = raw_response.choices[0].message.content
    except Exception as e:
        return e

    try:
        analysis = json.loads(message_content)
    except json.JSONDecodeError:
        raise ValueError("Invalid JSON format returned by GPT")

    required_fields = ["category", "type", "reason", "advice"]
    if not all(field in analysis for field in required_fields):
        raise ValueError("Missing required analysis fields")

    return analysis

