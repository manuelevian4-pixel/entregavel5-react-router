import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

export default function Layout() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <NavBar />
      <main className="mx-auto max-w-5xl px-4 pb-12 pt-24">
        <Outlet />
      </main>
    </div>
  )
}