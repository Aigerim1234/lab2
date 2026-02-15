import { useSelector } from 'react-redux'

function App() {

  const title = useSelector((state) => state.data.title)
  const description = useSelector((state) => state.data.description)
  const students = useSelector((state) => state.data.students)

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{title}</h1>
      <p>{description}</p>

      <h2>Список студентов:</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
