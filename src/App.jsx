import './App.css'
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Favorite from './pages/Favorite'
import { Routes,Route } from 'react-router-dom';
function App() {
  const movieNumber = 1;
  return (
    <>
      <NavBar></NavBar>
      <main className='main-content'>
         <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/favorite' element={<Favorite/>}></Route>
         </Routes>
      </main>
    </>
  )
}

export default App
//another function
