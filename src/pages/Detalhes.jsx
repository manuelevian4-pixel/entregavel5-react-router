import { Link, useParams } from 'react-router-dom'
import { cursos } from '../data/cursos.js'

export default function Detalhes() {
  const { id } = useParams()
  const curso = cursos.find((c) => c.id === Number(id))

  return (
    <section>
      <Link to="/listagem" className="text-sm text-stone-500">← Voltar</Link>
      <p className="mt-4 font-semibold text-amber-700">ID da URL: {id}</p>
      {curso ? (
        <div className="mt-4 rounded-xl border bg-white p-6">
          <h1 className="text-3xl font-bold">{curso.nome}</h1>
          <p className="mt-2 text-stone-600">Carga horária: {curso.horas} horas</p>
        </div>
      ) : (
        <p className="mt-4">Curso não encontrado.</p>
      )}
    </section>
  )
}