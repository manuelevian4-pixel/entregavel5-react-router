import { NavLink } from 'react-router-dom'

function classeDoLink({ isActive }) {
  return isActive
    ? 'rounded-full bg-amber-600 px-4 py-2 font-semibold text-white'
    : 'rounded-full px-4 py-2 text-stone-600 hover:bg-stone-100'
}

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 border-b bg-white">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <span className="text-lg font-bold">Catálogo</span>
        <div className="flex gap-1 text-sm sm:gap-2 sm:text-base">
          <NavLink to="/" end className={classeDoLink}>Home</NavLink>
          <NavLink to="/listagem" className={classeDoLink}>Listagem</NavLink>
        </div>
      </nav>
    </header>
  )
}