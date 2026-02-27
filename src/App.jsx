
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/home/home'
import NoPage from './noPage./noPage'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/*' element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
