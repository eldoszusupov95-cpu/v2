export const gradeColor = g =>
  g >= 4.7 ? '#4ade80' : g >= 4.2 ? '#22c55e' : g >= 3.5 ? '#fb923c' : '#f87171'

export default function GradeBadge({ grade, size = 28 }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: size,
      fontWeight: 700,
      color: gradeColor(grade),
      lineHeight: 1,
    }}>
      {grade}
    </span>
  )
}
