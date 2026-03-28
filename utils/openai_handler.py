import json
from openai import OpenAI
import os

client = None


def get_openai_client():
    """Lazily initialize OpenAI client so app can start without API key."""
    global client
    if client is not None:
        return client

    api_key = os.getenv('OPENAI_API_KEY')
    if not api_key or api_key == 'your_openai_api_key_here':
        return None

    client = OpenAI(api_key=api_key)
    return client

def generate_brand(brand_idea):
    """
    Generate brand identity using OpenAI with JSON response format.
    This ensures structured, parseable output without conversational text.
    """
    prompt = f"""
    Act as a professional branding agency. Create a brand identity for: "{brand_idea}"
    Return ONLY a JSON object with this exact structure:
    {{
        "taglines": ["string", "string", "string", "string", "string"],
        "description": "2-3 sentence bio",
        "colors": [
            {{"name": "Primary", "hex": "#000000"}}, 
            {{"name": "Secondary", "hex": "#FFFFFF"}},
            {{"name": "Accent", "hex": "#6366f1"}}
        ],
        "fonts": ["Heading Font", "Body Font"],
        "styleVibe": "e.g., Minimalist, Energetic, Luxury",
        "logoIdeas": ["concept 1", "concept 2", "concept 3"],
        "instagramCaptions": ["caption 1", "caption 2", "caption 3"],
        "adCopy": "Short punchy ad text 1-2 sentences"
    }}
    
    Make sure:
    - Taglines are catchy, short, and brand-ready
    - Description reads like a brand bio for Instagram
    - Colors have realistic hex codes
    - Fonts are real, modern font names (Montserrat, Bebas Neue, etc)
    - Style vibe fits the brand idea
    - Logo ideas are creative concept descriptions
    - Captions are Instagram-ready with emojis
    - Ad copy is compelling and actionable
    """
    
    try:
        ai_client = get_openai_client()
        if ai_client is None:
            print("OpenAI API key not configured. Using fallback brand response.")
            return get_fallback_brand()

        response = ai_client.chat.completions.create(
            model='gpt-4-turbo-preview',
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},  # Force JSON response
            temperature=0.8,
            max_tokens=2000
        )
        
        # Parse and return the JSON response
        brand_data = json.loads(response.choices[0].message.content)
        return brand_data
        
    except json.JSONDecodeError as e:
        print(f"JSON Parse Error: {e}")
        # Fallback: return structured empty response
        return get_fallback_brand()
    except Exception as e:
        print(f"OpenAI API Error: {e}")
        return get_fallback_brand()


def get_fallback_brand():
    """Fallback brand object if API fails"""
    return {
        "taglines": [
            "Your Brand Here",
            "Stand Out Bold",
            "Make Your Mark",
            "Be Unforgettable",
            "Own Your Vision"
        ],
        "description": "A brand crafted for those who refuse to blend in. Bold, modern, and ready to take the world by storm.",
        "colors": [
            {"name": "Primary", "hex": "#000000"},
            {"name": "Secondary", "hex": "#FFFFFF"},
            {"name": "Accent", "hex": "#6366f1"}
        ],
        "fonts": ["Montserrat", "Inter"],
        "styleVibe": "Bold, Modern, Energetic",
        "logoIdeas": [
            "Geometric shape with dynamic motion",
            "Wordmark with strong typography",
            "Abstract icon symbolizing innovation"
        ],
        "instagramCaptions": [
            "No excuses. Just results. 💪 #BuiltDifferent",
            "Your grind, our gear. Let's go. 🚀",
            "Bold moves only. Are you in? 🔥"
        ],
        "adCopy": "Level up your game. This is what champions choose."
    }
