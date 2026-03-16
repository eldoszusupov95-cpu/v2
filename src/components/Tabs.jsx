import s from './Tabs.module.css'

const TABS = [['all','Все предметы'],['fav','Избранное'],['done','Завершённые']]

export default function Tabs({ active, onChange }) {
  return (
    <div className={s.tabs}>
      {TABS.map(([k, l]) => (
        <button
          key={k}
          onClick={() => onChange(k)}
          className={`${s.btn} ${active === k ? s.active : ''}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
