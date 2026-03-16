import s from './SearchBar.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className={s.row}>
      <div className={s.wrap}>
        <span className={s.icon}>⌕</span>
        <input
          className={s.input}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Поиск предметов или преподавателей..."
        />
      </div>
      <button className={s.btn}>⚙ Фильтры</button>
      <button className={s.btn}>⇅ Сортировка</button>
    </div>
  )
}
