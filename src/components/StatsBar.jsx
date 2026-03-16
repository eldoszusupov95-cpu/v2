import s from './StatsBar.module.css'

const STATS = [
  { value:'4.3', label:'Средний балл',    sub:'GPA за семестр' },
  { value:'6',   label:'Всего предметов', sub:'Осенний семестр 2024' },
  { value:'5',   label:'Сдано',           sub:'83% успеваемость' },
  { value:'1',   label:'В процессе',      sub:'До конца семестра' },
]

export default function StatsBar() {
  return (
    <div className={s.grid}>
      {STATS.map(st => (
        <div key={st.label} className={s.card}>
          <div className={s.val}>{st.value}</div>
          <div className={s.label}>{st.label}</div>
          <div className={s.sub}>{st.sub}</div>
        </div>
      ))}
    </div>
  )
}
