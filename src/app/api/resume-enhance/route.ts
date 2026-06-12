import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest
) {
  try {

    const body =
      await req.json();

    const resume =
      body.resume;

    if (!resume) {

      return NextResponse.json(
        {
          error:
            "Resume is required",
        },
        {
          status: 400,
        }
      );

    }

    const prompt = `
You are a professional resume writer.

Improve the following resume.

Requirements:

1. Keep the same language.
2. Fix grammar.
3. Improve wording.
4. Make it more professional.
5. Add stronger achievements.
6. Do not invent fake experience.
7. Return only the improved resume.

Resume:

${resume}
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
                  "You are a professional resume expert.",
              },
              {
                role: "user",
                content:
                  prompt,
              },
            ],

            temperature: 0.7,
            max_tokens: 3000,
          }),
        }
      );

    const data =
      await response.json();

    const enhancedResume =
      data?.choices?.[0]
        ?.message?.content;

    return NextResponse.json({
      enhancedResume:
        enhancedResume ||
        resume,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error:
          "Resume enhancement failed",
      },
      {
        status: 500,
      }
    );

  }
}