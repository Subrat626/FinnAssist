export default function BudgetBreakdown({ data }: { data: any }) {
  if (!data || !data.breakdown) return null;

  return (
    <div className="budget-breakdown">
      <h4>{data.destination}</h4>
      <p>
        {data.duration} — {data.currency} {data.totalAmount}
      </p>
      <ul>
        {data.breakdown.map((item: any) => (
          <li key={item.category}>
            <strong>{item.category}</strong>: {item.currency || data.currency} {item.amount} ({item.percentage}%)
          </li>
        ))}
      </ul>
    </div>
  );
}
