import type { Message } from "../Types";

const timeFormat = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function MessageBubble({
  message,
  className = "",
}: {
  message: Message;
  className?: string;
}) {
  const isUser = message.role === "user";
  const bubbleClass = isUser ? "bubble user" : "bubble assistant";

  const breakdown = message.meta?.breakdown;
  const savingsPlan = message.meta?.savingsPlan;

  console.log("MessageBubble meta:", message.meta);

  return (
    <div className={`message-row ${isUser ? "align-right" : "align-left"} ${className}`}>
      <div className={bubbleClass}>
        <div className="bubble-text">{message.text}</div>

        {/* ✅ Budget Breakdown */}
        {breakdown && (
          <div className="budget-card">
            <div className="budget-header">
              <h4>Spending Breakdown</h4>
              <div className="budget-progress"></div>
            </div>
            <ul className="budget-breakdown">
              {breakdown.map((item, idx) => (
                <li className="budget-item" key={idx}>
                  <span>{item.category}</span>
                  <span className="budget-values">{item.amount}</span>
                </li>
              ))}
            </ul>
            <button className="action-btn outlined">Explore Details</button>
          </div>
        )}

        {/* ✅ Savings Plan */}
        {savingsPlan && (
          <div className="budget-card savings-card">
            <div className="budget-header">
              <h4>Set up your savings plan</h4>
            </div>
            <ul className="budget-breakdown">
              <li className="budget-item">
                <span>Goal</span>
                <strong>{savingsPlan.goal}</strong>
              </li>
              <li className="budget-item">
                <span>Weekly Amount</span>
                <strong>{savingsPlan.weeklyAmount}</strong>
              </li>
              <li className="budget-item">
                <span>Timeline</span>
                <strong>{savingsPlan.timeline}</strong>
              </li>
              <li className="budget-item">
                <span>Target</span>
                <strong>{savingsPlan.target}</strong>
              </li>
              <li className="budget-item">
                <span>Account</span>
                <strong>{savingsPlan.account}</strong>
              </li>
            </ul>
            <button className="action-btn filled">
              Begin Saving →
            </button>
          </div>
        )}

        <div className="bubble-meta">
          <small>{timeFormat(message.createdAt)}</small>
        </div>
      </div>
    </div>
  );
}
