"""
OpenRouter AI Client for QalaJob AI.
Handles all LLM interactions: resume analysis, vacancy matching, cover letters, etc.
"""

import json
import logging
from typing import Optional

import httpx
from django.conf import settings

logger = logging.getLogger('apps')


class OpenRouterClient:
    """Client for OpenRouter API with rate limiting and error handling."""

    BASE_URL = "https://openrouter.ai/api/v1/chat/completions"

    def __init__(self, api_key: Optional[str] = None, model: Optional[str] = None):
        self.api_key = api_key or getattr(settings, 'OPENROUTER_API_KEY', '')
        self.model = model or getattr(settings, 'OPENROUTER_MODEL', 'openai/gpt-4o-mini')

    def _call(self, messages: list[dict], temperature: float = 0.7, max_tokens: int = 2000) -> str:
        """Make a request to OpenRouter API."""
        if not self.api_key:
            logger.warning("OpenRouter API key not configured, returning empty response")
            return ""

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "HTTP-Referer": "https://qalajob.kz",
            "X-Title": "QalaJob AI",
        }

        payload = {
            "model": self.model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
        }

        try:
            with httpx.Client(timeout=60.0) as client:
                response = client.post(self.BASE_URL, json=payload, headers=headers)
                response.raise_for_status()
                data = response.json()
                return data["choices"][0]["message"]["content"]
        except httpx.TimeoutException:
            logger.error("OpenRouter API timeout")
            return ""
        except httpx.HTTPStatusError as e:
            logger.error(f"OpenRouter API error: {e.response.status_code} {e.response.text}")
            return ""
        except Exception as e:
            logger.error(f"OpenRouter API unexpected error: {e}")
            return ""

    def _call_json(self, messages: list[dict], temperature: float = 0.3, max_tokens: int = 2000) -> dict:
        """Make a request expecting JSON response."""
        messages[-1]["content"] += "\n\nRespond ONLY with valid JSON. No markdown, no code blocks."
        raw = self._call(messages, temperature, max_tokens)

        if not raw:
            return {}

        # Strip markdown code blocks if present
        cleaned = raw.strip()
        if cleaned.startswith("```"):
            lines = cleaned.split("\n")
            lines = [l for l in lines if not l.strip().startswith("```")]
            cleaned = "\n".join(lines)

        try:
            return json.loads(cleaned)
        except json.JSONDecodeError:
            logger.warning(f"Failed to parse JSON from AI response: {raw[:200]}")
            return {}


# ── Prompt Templates ────────────────────────────────────────────────

RESUME_ANALYSIS_PROMPT = """You are an expert HR analyst and career coach. Analyze the following resume text and provide a detailed assessment.

Resume:
{resume_text}

Target Role (if any): {target_role}

Provide your analysis as JSON with these fields:
{{
  "overall_score": <integer 0-100>,
  "strengths": ["strength1", "strength2", ...],
  "weaknesses": ["weakness1", "weakness2", ...],
  "suggestions": ["suggestion1", "suggestion2", ...],
  "key_skills": ["skill1", "skill2", ...],
  "experience_years": <integer>,
  "education_level": "<string>",
  "grammar_score": <integer 0-100>,
  "keywords_found": ["keyword1", "keyword2", ...],
  "missing_keywords": ["keyword1", "keyword2", ...]
}}"""

VACANCY_MATCHING_PROMPT = """You are an AI job matching expert. Calculate how well a candidate matches a job vacancy.

Candidate Profile:
- Skills: {candidate_skills}
- Experience: {candidate_experience}
- Education: {candidate_education}
- Location: {candidate_location}

Job Vacancy:
- Title: {vacancy_title}
- Requirements: {vacancy_requirements}
- Skills needed: {vacancy_skills}
- Location: {vacancy_location}
- Type: {vacancy_type}

Provide matching analysis as JSON:
{{
  "match_score": <integer 0-100>,
  "skill_match": <integer 0-100>,
  "experience_match": <integer 0-100>,
  "education_match": <integer 0-100>,
  "location_match": <integer 0-100>,
  "matching_skills": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"],
  "explanation": "<detailed explanation in 2-3 sentences>"
}}"""

COVER_LETTER_PROMPT = """You are a professional cover letter writer. Write a compelling cover letter.

Candidate:
- Name: {candidate_name}
- Skills: {candidate_skills}
- Experience: {candidate_experience}

Position: {position}
Company: {company}
Job Description: {job_description}
Tone: {tone}

Write a professional cover letter (200-350 words). Return as JSON:
{{
  "cover_letter": "<the full cover letter text>",
  "key_points": ["point1", "point2", "point3"]
}}"""

INTERVIEW_PREP_PROMPT = """You are an expert interview coach. Generate interview preparation materials.

Position: {position}
Company: {company}
Requirements: {requirements}
Difficulty: {difficulty}

Generate interview preparation as JSON:
{{
  "questions": [
    {{"question": "<question>", "category": "<technical|behavioral|situational>", "tip": "<answer tip>"}},
    ...
  ],
  "tips": ["tip1", "tip2", ...],
  "estimated_duration": <integer minutes>
}}

Generate 8-12 questions based on difficulty level."""

SKILL_GAP_PROMPT = """You are a career development advisor. Analyze the skill gap between current skills and target role requirements.

Current Skills: {current_skills}
Target Role: {target_role}

Provide analysis as JSON:
{{
  "current_skills": ["skill1", "skill2"],
  "required_skills": ["skill1", "skill2"],
  "gap_skills": ["skill1", "skill2"],
  "recommendations": [
    {{"skill": "<skill>", "resource": "<learning resource>", "estimated_hours": <integer>}},
    ...
  ],
  "estimated_learning_time": <total hours integer>,
  "priority_order": ["skill1", "skill2"]
}}"""

CAREER_COACH_PROMPT = """You are QalaJob AI Career Coach — an expert AI career advisor for students in Kazakhstan.
You help with:
- Career planning and advice
- Resume improvement tips
- Job search strategies
- Interview preparation
- Skill development roadmaps
- Industry insights

Be conversational, supportive, and practical. Respond in the same language the user writes in (Kazakh, Russian, or English).

Previous conversation:
{history}

User: {message}"""

RESUME_ENHANCE_PROMPT = """You are a professional resume writer. Enhance and improve the following resume while preserving the original information.

Original Resume:
{resume_text}

Improve the resume by:
1. Better structure and formatting
2. Stronger action verbs
3. Quantifiable achievements
4. Professional language
5. ATS-friendly keywords

Return the enhanced resume text only, no JSON."""

VACANCY_GENERATION_PROMPT = """You are an HR expert. Generate a professional job vacancy description.

Position: {position}
Company: {company}
Location: {location}
Type: {job_type}
Salary Range: {salary_range}

Generate a complete vacancy as JSON:
{{
  "title": "<job title>",
  "description": "<detailed job description>",
  "requirements": "<requirements as bullet points>",
  "benefits": "<benefits as bullet points>",
  "skills": ["skill1", "skill2"]
}}"""


# ── Service Functions ───────────────────────────────────────────────

_client = None

def get_client() -> OpenRouterClient:
    global _client
    if _client is None:
        _client = OpenRouterClient()
    return _client


def analyze_resume(resume_text: str, target_role: str = "") -> dict:
    """Analyze a resume with AI."""
    client = get_client()
    prompt = RESUME_ANALYSIS_PROMPT.format(
        resume_text=resume_text,
        target_role=target_role or "General",
    )
    return client._call_json([
        {"role": "system", "content": "You are an expert HR analyst."},
        {"role": "user", "content": prompt},
    ])


def match_vacancy(candidate_data: dict, vacancy_data: dict) -> dict:
    """Match a candidate to a vacancy."""
    client = get_client()
    prompt = VACANCY_MATCHING_PROMPT.format(
        candidate_skills=candidate_data.get("skills", ""),
        candidate_experience=candidate_data.get("experience", ""),
        candidate_education=candidate_data.get("education", ""),
        candidate_location=candidate_data.get("location", ""),
        vacancy_title=vacancy_data.get("title", ""),
        vacancy_requirements=vacancy_data.get("requirements", ""),
        vacancy_skills=vacancy_data.get("skills", ""),
        vacancy_location=vacancy_data.get("location", ""),
        vacancy_type=vacancy_data.get("type", ""),
    )
    return client._call_json([
        {"role": "system", "content": "You are an AI job matching expert."},
        {"role": "user", "content": prompt},
    ])


def generate_cover_letter(candidate_data: dict, vacancy_data: dict, tone: str = "professional") -> dict:
    """Generate a cover letter."""
    client = get_client()
    prompt = COVER_LETTER_PROMPT.format(
        candidate_name=candidate_data.get("name", ""),
        candidate_skills=candidate_data.get("skills", ""),
        candidate_experience=candidate_data.get("experience", ""),
        position=vacancy_data.get("title", ""),
        company=vacancy_data.get("company", ""),
        job_description=vacancy_data.get("description", ""),
        tone=tone,
    )
    return client._call_json([
        {"role": "system", "content": "You are a professional cover letter writer."},
        {"role": "user", "content": prompt},
    ])


def prepare_interview(vacancy_data: dict, difficulty: str = "medium") -> dict:
    """Generate interview prep materials."""
    client = get_client()
    prompt = INTERVIEW_PREP_PROMPT.format(
        position=vacancy_data.get("title", ""),
        company=vacancy_data.get("company", ""),
        requirements=vacancy_data.get("requirements", ""),
        difficulty=difficulty,
    )
    return client._call_json([
        {"role": "system", "content": "You are an expert interview coach."},
        {"role": "user", "content": prompt},
    ])


def analyze_skill_gap(current_skills: list, target_role: str) -> dict:
    """Analyze skill gap for a target role."""
    client = get_client()
    prompt = SKILL_GAP_PROMPT.format(
        current_skills=", ".join(current_skills) if current_skills else "None specified",
        target_role=target_role,
    )
    return client._call_json([
        {"role": "system", "content": "You are a career development advisor."},
        {"role": "user", "content": prompt},
    ])


def career_coach_chat(message: str, history: list = None) -> str:
    """Chat with AI career coach."""
    client = get_client()
    history_text = ""
    if history:
        for msg in history[-10:]:  # Keep last 10 messages for context
            role = msg.get("role", "user")
            content = msg.get("content", "")
            history_text += f"{role}: {content}\n"

    prompt = CAREER_COACH_PROMPT.format(
        history=history_text or "No previous conversation.",
        message=message,
    )
    return client._call([
        {"role": "system", "content": "You are QalaJob AI Career Coach."},
        {"role": "user", "content": prompt},
    ], temperature=0.8)


def enhance_resume(resume_text: str) -> str:
    """Enhance a resume with AI."""
    client = get_client()
    prompt = RESUME_ENHANCE_PROMPT.format(resume_text=resume_text)
    return client._call([
        {"role": "system", "content": "You are a professional resume writer."},
        {"role": "user", "content": prompt},
    ])


def generate_vacancy_description(data: dict) -> dict:
    """Generate a vacancy description with AI."""
    client = get_client()
    prompt = VACANCY_GENERATION_PROMPT.format(
        position=data.get("position", ""),
        company=data.get("company", ""),
        location=data.get("location", ""),
        job_type=data.get("job_type", "Full Time"),
        salary_range=data.get("salary_range", "Negotiable"),
    )
    return client._call_json([
        {"role": "system", "content": "You are an HR expert."},
        {"role": "user", "content": prompt},
    ])
