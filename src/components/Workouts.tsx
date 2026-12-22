import { use, useState } from "react"


export default function Workouts() {
    const [workouts, setWorkouts] = useState<string[]>([])
    const [title, setTitle] = useState("")
    return (
        <section>
            <h1>Тренировки</h1>
            <p>Всего {workouts.length}</p>
            <div>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </div>
            <button className=""
                onClick={() => {
                    setWorkouts([...workouts, title])
                    setTitle("")
                }
                }>
                Добавить тренировку
            </button>
        </section>
    )
}