import s from './SubjectCard.module.css'
import GradeBadge from './GradeBadge'
import { gradeColor } from './GradeBadge'

export default function SubjectCard({ subject, index, onOpen, onToggleStar }) {
  return (
    <div
      className={s.card}
      style={{ animationDelay: `${index * 0.07}s` }}
      onClick={() => onOpen(subject.id)}
    >
      <div className={s.top}>
        <GradeBadge grade={subject.grade} />
        <button
          className={`${s.star} ${subject.starred ? s.starOn : ''}`}
          onClick={e => { e.stopPropagation(); onToggleStar(subject.id) }}
        >
          {subject.starred ? '★' : '☆'}
        </button>
      </div>

      <h3 className={s.name}>{subject.name}</h3>
      <p className={s.teacher}>🏫 {subject.teacher}</p>

      <div className={s.divider} />

      <div className={s.status} style={{ color: gradeColor(subject.grade) }}>
        {subject.status === 'passed' ? '✓ Зачтено' : '⏳ В процессе'}
        {' · '}Семестр {subject.semester}
      </div>

      <div className={s.chips}>
        {subject.scores.map(sc => (
          <div key={sc.l} className={s.chip}>
            {sc.i} <span>{sc.l}</span> <strong>{sc.v}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
