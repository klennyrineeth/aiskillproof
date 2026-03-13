import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { skillName, skillDescription } = await req.json();

    const openAiKey = Deno.env.get("OPENAI_API_KEY");

    if (!openAiKey) {
      return new Response(
        JSON.stringify({
          questions: [
            {
              question: `What are the fundamental concepts of ${skillName}?`,
              type: "text",
            },
            {
              question: `Explain a practical application of ${skillName} in real-world scenarios.`,
              type: "text",
            },
            {
              question: `What are the best practices when working with ${skillName}?`,
              type: "text",
            },
            {
              question: `Describe a challenge you might face with ${skillName} and how you would solve it.`,
              type: "text",
            },
            {
              question: `How would you explain ${skillName} to someone who is new to the field?`,
              type: "text",
            },
          ],
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const prompt = `Generate 5 assessment questions to test someone's knowledge and skills in ${skillName}.

Context: ${skillDescription}

Requirements:
- Questions should be open-ended and require detailed answers
- Cover different aspects: fundamentals, practical application, best practices, problem-solving, and teaching ability
- Questions should be clear and specific
- Appropriate difficulty level to distinguish between Beginner, Intermediate, and Advanced levels

Return ONLY a JSON array of question objects with this format:
[
  {
    "question": "Question text here",
    "type": "text"
  }
]`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${openAiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert assessment creator. Return only valid JSON arrays.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const questionsText = data.choices[0].message.content.trim();
    const questions = JSON.parse(questionsText.replace(/```json\n?|\n?```/g, ""));

    return new Response(
      JSON.stringify({ questions }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
