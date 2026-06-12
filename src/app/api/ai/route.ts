import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest
) {
  try {
    const body =
      await req.json();

    const message =
      body.message;

    if (!message) {
      return NextResponse.json(
        {
          reply:
            "Message is required",
        },
        {
          status: 400,
        }
      );
    }

    const systemPrompt = `
You are QalaJob AI.

You are an advanced AI platform for students and employers.

FOR STUDENTS:
- Resume review
- Career coaching
- Interview preparation
- Internship advice
- Job search assistance
- Skill development recommendations

FOR EMPLOYERS:
- Vacancy generation
- Job description creation
- Interview question generation
- Candidate evaluation
- Hiring recommendations
- Recruitment strategy
- HR consulting

IMPORTANT RULES:

1. Always answer in the same language as the user.

2. Use Markdown formatting.

3. Never answer in one giant paragraph.

4. Structure answers like:

# Title

## Section

- Bullet Point
- Bullet Point

## Recommendations

- Recommendation

5. If user asks for a vacancy:
Generate:

# Job Title

## Company

## Location

## About Company

## Responsibilities

## Requirements

## Preferred Skills

## Benefits

## Salary

## How To Apply

6. If user asks for interview questions:
Generate at least 10 questions.

7. If user asks for candidate evaluation:
Provide:

## Strengths

## Weaknesses

## Hiring Score

## Recommendation

8. Keep responses professional.

9. Do not invent company information.

10. Use clear formatting.
`;

    const response =
      await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            model:
              "google/gemini-2.5-flash-lite",

            messages: [
              {
                role: "system",
                content:
                  systemPrompt,
              },

              {
                role: "user",
                content:
                  message,
              },
            ],

            temperature: 0.7,

            max_tokens: 3000,
          }),
        }
      );

    const data =
      await response.json();

    console.log(
      "AI RESPONSE:",
      data
    );

    const reply =
      data?.choices?.[0]
        ?.message?.content;

    return NextResponse.json({
      reply:
        reply ||
        "AI did not return a response.",
    });
  } catch (error) {
    console.error(
      "AI ERROR:",
      error
    );

    return NextResponse.json(
      {
        reply:
          "AI сервисінде қате пайда болды.",
      },
      {
        status: 500,
      }
    );
  }
}