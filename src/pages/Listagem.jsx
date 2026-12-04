import { Link } from 'react-router-dom'
import { cursos } from '../data/cursos.js'

export default function Listagem() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Listagem de cursos</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {cursos.map((curso) => (
          <li key={curso.id}>
            <Link to={`/item/${curso.id}`} className="block rounded-xl border bg-white p-5 hover:shadow">
              <h2 className="font-semibold">{curso.nome}</h2>
              <p className="text-sm text-stone-500">{curso.horas} horas</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}