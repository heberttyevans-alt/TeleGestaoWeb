import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import PrivateRoute from './components/PrivateRoute.jsx'
import AppLayout from './components/AppLayout.jsx'
import CriarCliente from './pages/CriarClientes.jsx'
import CadastroUsuarios from './pages/CadastroUsuarios.jsx'
import OrdensServico from './pages/OrdensServico.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateRoute><AppLayout /></PrivateRoute>}>
          <Route path="/ordens-servico" element={<OrdensServico />} />
          <Route path="/cadastro-clientes" element={<CriarCliente />} />
          <Route path="/cadastro-usuarios" element={<CadastroUsuarios />} />
          <Route path="/" element={<Dashboard />}/>
        </Route>
        

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
