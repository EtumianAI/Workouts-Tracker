import { useState } from 'react'
import Workouts from './components/Workouts'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState("workouts")
  return (
    <div className="app">
      <aside className='sidebar'>
        <button className="sidebar__btn"
          onClick={() => setActiveSection("workouts")}>Тренировки</button>
        <button className="sidebar__btn"
          onClick={() => setActiveSection("nutrition")}
        >Питание</button>
        <button className="sidebar__btn"
          onClick={() => setActiveSection("measurements")}>Замеры</button>
      </aside>
      <main className='content'>
        {activeSection === "workouts" && <Workouts />}
        {activeSection === "nutrition" && <section>Питание</section>}
        {activeSection === "measurements" && <section>Замеры</section>}
      </main>
    </div>
  )
}
export default App
