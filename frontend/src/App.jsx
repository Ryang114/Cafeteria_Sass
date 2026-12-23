import { Routes, Route, Navigate } from 'react-router-dom';
import Cadastro from './pages/Cadastro.jsx';
import Login from './pages/Login.jsx';
function App() {

  return (
    <Routes>
      <Route path='/' element={<Navigate to={"/login"} replace />} />
      <Route path='/cadastro' element={<Cadastro />} />
      <Route path='/login' element={<Login />} />
    </Routes>

  );
}

export default App;