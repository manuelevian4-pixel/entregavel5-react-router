import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1 className="text-4xl font-bold">Bem-vindo ao Catálogo</h1>
      <p className="mt-3 text-stone-600">Navegue entre as páginas sem recarregar o navegador.</p>
      <Link to="/listagem" className="mt-6 inline-block rounded-full bg-stone-900 px-6 py-3 text-white">
        Ver cursos
      </Link>
    </section>
  )
}