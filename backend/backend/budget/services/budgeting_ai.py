from openai import OpenAI
from flask import current_app
import json


class AIAnalysis:
    def __init__(self):
        self.api_key = current_app.config["OPENAI_API_KEY"]
        self.client = OpenAI(api_key=self.api_key)  # Fixed initialization

    def get_ai_analysis(
        self,
        income,
        expenses,
        surplus,
        emergency_buffer,
        available_investable,
        expense_breakdown=None,
    ):
        prompt = f"""
        Analyze this budget scenario for a property investor:
        - Monthly Income: ${income:,.2f}
        - Monthly Expenses: ${expenses:,.2f}
        - Monthly Surplus: ${surplus:,.2f}
        - Recommended Emergency Buffer: ${emergency_buffer:,.2f}
        - Available for Investment: ${available_investable:,.2f}

        Provide your response in strict JSON format with only these keys:
        {{
            "warnings": ["list", "of", "warnings"],
            "suggestions": [
                "Prioritize cutting: [Top 3 non-essential categories]",
                "Specific cuts like: 'Reduce [Category] by $X/month'"
            ],
            "summary": "brief overall summary"
        }}
        Focus on:
        - Budget optimization opportunities
        - Risk factors
        - Investment readiness
        - Emergency fund adequacy
        - Any red flags
        """

        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                response_format={"type": "json_object"},
                messages=[
                    {
                        "role": "system",
                        "content": "You are a financial advisor specializing in property investment. Provide clear, actionable advice. Always return valid JSON. The summary MUST be exactly five words.",
                    },
                    {"role": "user", "content": prompt},
                ],
                temperature=0.7,
                max_tokens=250,  # Increased for better responses
            )

            advice_text = response.choices[0].message.content
            try:
                # Parse the JSON response
                advice_data = json.loads(advice_text)
                return {
                    "warnings": advice_data.get("warnings", []),
                    "suggestions": advice_data.get("suggestions", []),
                    "summary": advice_data.get("summary", ""),
                    "is_ai": True,
                }
            except json.JSONDecodeError:
                # Fallback if JSON parsing fails
                return {
                    "warnings": [],
                    "suggestions": [],
                    "summary": advice_text,
                    "is_ai": True,
                }

        except Exception as e:
            current_app.logger.error(f"AI analysis failed: {str(e)}")
            return {
                **self.get_basic_analysis(income, expenses, surplus),
                "is_ai": False,
            }

    @staticmethod
    def get_basic_analysis(income, expenses, surplus):
        warnings = []
        suggestions = []
        expense_ratio = expenses / income if income > 0 else 1

        if expense_ratio > 0.7:
            warnings.append("High expense ratio - over 70% of income")
            suggestions.append("Review discretionary spending categories")

        if surplus < 0:
            warnings.append("Budget deficit - spending exceeds income")
            suggestions.append("Consider reducing expenses or increasing income")
        elif surplus < 1000:
            warnings.append("Low surplus - limited investment capacity")
            suggestions.append("Look for expense reduction opportunities")

        if surplus > 3000:
            suggestions.append("Consider increasing investment allocation")

        return {
            "warnings": warnings,
            "suggestions": suggestions,
            "summary": "Basic rules-based budget analysis",
            "is_ai": False,
        }
