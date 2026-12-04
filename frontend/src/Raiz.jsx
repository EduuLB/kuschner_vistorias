import { Suspense, lazy } from 'react'
import App from './App.jsx'

// O painel do Matheus só é baixado por quem abre /admin.
const Admin = lazy(() => import('./admin/Admin.jsx'))

function Raiz() {
  const ehAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin'
  if (!ehAdmin) return <App />

  return (
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  )
}

export default Raiz
