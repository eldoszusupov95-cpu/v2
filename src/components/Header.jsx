import s from './Header.module.css'

export default function Header() {
  return (
    <header className={s.hdr}>
      <div className={s.logo}>
        <div className={s.icon}>U</div>
        <div>
          <div className={s.name}>UniGrade</div>
          <div className={s.tagline}>Система управления успеваемостью</div>
        </div>
      </div>
      <div className={s.pill}>
        <div className={s.av}>ИП</div>
        <div>
          <div className={s.uname}>Иванов Петр</div>
          <div className={s.urole}>Студент • Группа CS-401</div>
        </div>
      </div>
    </header>
  )
}
