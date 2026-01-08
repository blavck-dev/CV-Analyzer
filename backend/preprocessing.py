import re

def clean_text(text):
    """تنظيف النصوص بإزالة الرموز والعلامات الخاصة."""
    text = text.lower()
    text = re.sub(r'\W+', ' ', text)
    text = text.strip()
    return text
