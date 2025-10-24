export interface SavingsPlan {
  goal: string;
  weeklyAmount: string;
  timeline: string;
  target: string;
  account: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
  meta?: {
    breakdown?: {
      category: string;
      amount: string;
    }[];
    savingsPlan?: SavingsPlan; // ✅ new field
  } | null;
}
