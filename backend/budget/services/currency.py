from forex_python.converter import CurrencyRates

def convert_currency(amount: float, from_currency: str, to_currency: str) -> float:
    if from_currency == to_currency:
        return amount
    
    c = CurrencyRates()
    rate = c.get_rate(from_currency, to_currency)  # Always fetches live rate
    return round(amount * rate, 2)