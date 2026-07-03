import logging
from typing import Any

import requests
from django.conf import settings
from django.core.cache import cache

logger = logging.getLogger(__name__)

OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'


def check_rate_limit(user_id: int) -> bool:
    key = f'ai_rate_{user_id}'
    count = cache.get(key, 0)
    limit = getattr(settings, 'AI_RATE_LIMIT_PER_HOUR', 30)
    if count >= limit:
        return False
    cache.set(key, count + 1, 3600)
    return True


def openrouter_chat(messages: list[dict[str, str]], system: str = '') -> str:
    api_key = getattr(settings, 'OPENROUTER_API_KEY', '')
    model = getattr(settings, 'OPENROUTER_MODEL', 'openai/gpt-4o-mini')

    if not api_key:
        last_user = next((m['content'] for m in reversed(messages) if m['role'] == 'user'), '')
        return (
            f"[Demo mode] Thank you for your message. "
            f"Configure OPENROUTER_API_KEY for live AI responses. "
            f"You asked: {last_user[:200]}"
        )

    payload: dict[str, Any] = {
        'model': model,
        'messages': ([{'role': 'system', 'content': system}] if system else []) + messages,
    }

    try:
        resp = requests.post(
            OPENROUTER_URL,
            headers={
                'Authorization': f'Bearer {api_key}',
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://qalajob.ai',
                'X-Title': 'QalaJob AI',
            },
            json=payload,
            timeout=60,
        )
        resp.raise_for_status()
        return resp.json()['choices'][0]['message']['content']
    except Exception as exc:
        logger.error('OpenRouter error: %s', exc)
        raise
