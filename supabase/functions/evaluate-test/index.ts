import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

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
    const { testId, userId, skillId, skillName } = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const openAiKey = Deno.env.get("OPENAI_API_KEY");

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: responses } = await supabase
      .from("responses")
      .select("*")
      .eq("test_id", testId)
      .order("question_index");

    if (!responses || responses.length === 0) {
      throw new Error("No responses found for this test");
    }

    let totalScore = 0;
    const evaluations = [];

    if (openAiKey) {
      for (const response of responses) {
        const evaluationPrompt = `Evaluate this answer for a ${skillName} assessment:

Question: ${response.question}
Answer: ${response.answer}

Provide:
1. A score from 0-20 (20 being excellent)
2. Specific feedback on the answer
3. Key strengths demonstrated
4. Areas for improvement

Return ONLY a JSON object with this format:
{
  "score": number (0-20),
  "feedback": "detailed feedback",
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"]
}`;

        const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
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
                content: "You are an expert skill evaluator. Return only valid JSON objects.",
              },
              {
                role: "user",
                content: evaluationPrompt,
              },
            ],
            temperature: 0.3,
          }),
        });

        const aiData = await aiResponse.json();
        const evaluationText = aiData.choices[0].message.content.trim();
        const evaluation = JSON.parse(evaluationText.replace(/```json\n?|\n?```/g, ""));

        totalScore += evaluation.score;
        evaluations.push(evaluation);

        await supabase
          .from("responses")
          .update({
            evaluation,
            score: evaluation.score,
          })
          .eq("id", response.id);
      }
    } else {
      for (const response of responses) {
        const wordCount = response.answer.trim().split(/\s+/).length;
        const score = Math.min(20, Math.max(5, Math.floor(wordCount / 10)));

        totalScore += score;

        const evaluation = {
          score,
          feedback: "Your response has been recorded.",
          strengths: ["Provided an answer"],
          improvements: ["Consider adding more detail"],
        };

        evaluations.push(evaluation);

        await supabase
          .from("responses")
          .update({
            evaluation,
            score,
          })
          .eq("id", response.id);
      }
    }

    const finalScore = Math.round((totalScore / (responses.length * 20)) * 100);

    let skillLevel: string;
    if (finalScore >= 80) {
      skillLevel = "Advanced";
    } else if (finalScore >= 60) {
      skillLevel = "Intermediate";
    } else {
      skillLevel = "Beginner";
    }

    const verificationId = `SP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const { data: certificate } = await supabase
      .from("certificates")
      .insert({
        user_id: userId,
        skill_id: skillId,
        test_id: testId,
        verification_id: verificationId,
        score: finalScore,
        skill_level: skillLevel,
      })
      .select()
      .single();

    await supabase
      .from("tests")
      .update({ status: "evaluated" })
      .eq("id", testId);

    return new Response(
      JSON.stringify({
        certificate,
        evaluations,
        finalScore,
        skillLevel,
      }),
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
