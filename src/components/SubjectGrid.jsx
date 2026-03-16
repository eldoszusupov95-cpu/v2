import s from './SubjectGrid.module.css'
import SubjectCard from './SubjectCard'

export default function SubjectGrid({ subjects, onOpen, onToggleStar }) {
  if (subjects.length === 0) {
    return <p className={s.empty}>Предметы не найдены</p>
  }
  return (
    <div className={s.grid}>
      {subjects.map((sub, i) => (
        <SubjectCard
          key={sub.id}
          subject={sub}
          index={i}
          onOpen={onOpen}
          onToggleStar={onToggleStar}
        />
      ))}
    </div>
  )
}
