import data from "./sample-conversations-api-response.json";
import type { Message } from "../Types";

const wait = (ms = 500) => new Promise((res) => setTimeout(res, ms));

export async function getAssistantResponse(
  userMessage: string
): Promise<{ assistant: Message; suggestions?: string[] }> {
  await wait();

  const lower = userMessage.toLowerCase();

  // ✅ Try to find a relevant conversation based on partial match
  const conv = data.conversations.find((c) =>
    c.messages.some(
      (m) =>
        m.type === "user" &&
        lower.includes(m.content.toLowerCase())
    )
  );
  // ✅ If no matching conversation is found — return polite error message
  if (!conv) {
    const assistant: Message = {
      id: `not_found_${Date.now()}`,
      role: "assistant",
      text:
        "Sorry, I couldn’t find a matching trip or budget example. Try asking about Japan, New York, or Thailand!",
      createdAt: new Date().toISOString(),
      meta: undefined,
    };

    // Random suggestions for next step
    const allUserMessages = data.conversations
      .flatMap((c) => c.messages)
      .filter((m) => m.type === "user")
      .map((m) => m.content);

    const shuffled = allUserMessages.sort(() => 0.5 - Math.random());
    const suggestions = shuffled.slice(0, 3);

    return { assistant, suggestions };
  }

  // ✅ Find the assistant/bot message for the matched conversation
  const botMsg = conv.messages.find((m) => m.type === "bot");

  if (!botMsg) {
    throw new Error(`No bot message found in conversation: ${conv.id}`);
  }

  // ✅ Attach budgetData to meta for UI breakdown rendering
  const assistant: Message = {
    id: botMsg.id,
    role: "assistant",
    text: botMsg.content,
    createdAt: new Date().toISOString(),
    meta: botMsg.budgetData
      ? {
          breakdown: botMsg.budgetData.breakdown
            ? botMsg.budgetData.breakdown.map((item: any) => ({
                category: item.category,
                amount: item.amount.toString(),
              }))
            : undefined,
          savingsPlan: botMsg.budgetData.savingsPlan
            ? {
                goal: botMsg.budgetData.savingsPlan.goalName,
                target: botMsg.budgetData.savingsPlan.targetAmount.toString(),
                account: botMsg.budgetData.savingsPlan.accountType,
                weeklyAmount: botMsg.budgetData.savingsPlan.weeklyAmount.toString(),
                timeline: botMsg.budgetData.savingsPlan.timeline,
              }
            : undefined,
        }
      : undefined,
  };

  // ✅ Random 3 user suggestions
  const allUserMessages = data.conversations
    .flatMap((c) => c.messages)
    .filter((m) => m.type === "user")
    .map((m) => m.content);

  const shuffled = allUserMessages.sort(() => 0.5 - Math.random());
  const suggestions = shuffled.slice(0, 3);

  return { assistant, suggestions };
}
