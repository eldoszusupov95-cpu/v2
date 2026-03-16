import { useEffect } from 'react'
import s from './Modal.module.css'
import { gradeColor } from './GradeBadge'

export default function Modal({ subject, onClose }) {
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [onClose])

  const gc = gradeColor(subject.grade)

  return (
    <div className={s.overlay} onClick={e => { if (e.target.classList.contains(s.overlay)) onClose() }}>
      <div className={s.modal}>
        <div className={s.head}>
          <div>
            <h2 className={s.title}>{subject.name}</h2>
            <p className={s.sub}>{subject.teacher} · Семестр {subject.semester}</p>
          </div>
          <button className={s.close} onClick={onClose}>✕</button>
        </div>

        <div className={s.body}>
          <div className={s.statBlock}>
            <div className={s.bigGrade} style={{ color: gc, borderColor: gc }}>{subject.grade}</div>
            <div>
              <div className={s.gradeLbl}>
                {subject.status === 'in-progress' ? 'Текущая оценка' : 'Итоговая оценка'}
              </div>
              <div className={s.gradeStatus} style={{ color: gc }}>
                {subject.status === 'passed' ? '✓ Зачтено' : '⏳ В процессе'}
              </div>
            </div>
          </div>

          <p className={s.sectionTitle}>📋 Все оценки</p>
          {subject.all.map(g => (
            <div key={g.n} className={s.row}>
              <div>
                <div className={s.gname}>{g.n}</div>
                <div className={s.gdate}>{g.d}</div>
              </div>
              <div className={s.gscore} style={{ color: gc }}>{g.s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
