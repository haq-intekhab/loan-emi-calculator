interface ResultCardProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function ResultCard({
  label,
  value,
  highlight = false,
}: ResultCardProps) {
  return (
    <div className="result-card">
      <p className="result-label">{label}</p>
      <h3 className={highlight ? "highlight" : ""}>{value}</h3>
    </div>
  );
}

export default ResultCard;