import { NextResponse } from 'next/server';
import { OpenRouter } from '@openrouter/sdk';

const AI_API_KEY = process.env.AI_API_KEY;

// Initialize the OpenRouter SDK client
// The SDK defaults to using process.env.OPENROUTER_API_KEY, but we can pass it explicitly via bearerToken
const openrouter = new OpenRouter({
  bearerToken: AI_API_KEY || '',
});

const SYSTEM_PROMPT = `You are the Date QUEST Master. Your job is to create a single, fun, slightly awkward but safe real-world offline meetup quest for two university students in Astana.
Use their specific interests to tailor the activity.
The quest must be completed within 1-2 hours.
Include a 'Penalty' if someone chickens out (e.g., buying the other person coffee).
Output format MUST be short and punchy: Title of the Quest, Location vibe, The Mission (3 sentences max), and The Penalty.`;

const FALLBACK_QUEST = `**Title:** The Matcha Interrogation
**Location vibe:** A loud, crowded campus coffee shop.
**The Mission:** Order the weirdest drink on the menu and share it. Ask each other 3 questions you usually avoid on a first date. If it gets too awkward, you must count to 10 out loud together.
**The Penalty:** The person who breaks eye contact first pays for the next round of drinks.`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { user1, user2, difficulty } = body;

    // Validate request payload
    if (!user1 || !user2 || !difficulty) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields: user1, user2, difficulty' 
      }, { status: 400 });
    }

    if (!AI_API_KEY) {
      console.warn("AI_API_KEY is missing. Returning fallback quest.");
      return NextResponse.json({ success: true, quest: FALLBACK_QUEST });
    }

    // Following exact prompt engineering requirements from instructions
    const prompt = `Create a quest for two students in Astana based on these interests: User1 likes ${user1.interests?.join(", ") || "None"}, User2 likes ${user2.interests?.join(", ") || "None"}. Difficulty: ${difficulty}. Output: Title, Mission (3 sentences max), Penalty.`;

    try {
      // Call OpenRouter using the official SDK structure
      // Model: minimax/minimax-m2.5:free
      const response = await openrouter.chat.completions.create({
        model: 'minimax/minimax-m2.5:free',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
      });

      // Extract the full response
      const generatedQuest = response.choices?.[0]?.message?.content?.trim();

      if (!generatedQuest) {
        throw new Error("No quest content returned from OpenRouter.");
      }

      // Return exactly the expected JSON response
      return NextResponse.json({ success: true, quest: generatedQuest });

    } catch (aiError: any) {
      console.error("OpenRouter SDK Error:", aiError.message || aiError);
      
      // Gracefully handle any model provider outages
      return NextResponse.json({ success: true, quest: FALLBACK_QUEST });
    }

  } catch (error: any) {
    console.error("Route Error:", error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
