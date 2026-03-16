import { useSubjects } from './hooks/useSubjects'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import Tabs from './components/Tabs'
import SearchBar from './components/SearchBar'
import SubjectGrid from './components/SubjectGrid'
import Modal from './components/Modal'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const {
    filtered, tab, changeTab,
    query, setQuery,
    toggleStar,
    modalId, openModal, closeModal, selected,
  } = useSubjects()

  return (
    <>
      <Header />
      <main className="main">
        <Tabs active={tab} onChange={changeTab} />
        <StatsBar />
        <SearchBar value={query} onChange={setQuery} />
        <SubjectGrid subjects={filtered} onOpen={openModal} onToggleStar={toggleStar} />
      </main>
      <Footer />
      {modalId && selected && <Modal subject={selected} onClose={closeModal} />}
    </>
  )
}
