import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { ListPage } from './InstrumentListPage'
import { SinglePage } from './InstrumentSinglePage'
import { NewInstrument } from './InstrumentCreatePage'

import './App.css'

export const App = () => {
 
  return (
    <>
    <Router>
      <nav className="navbar navbar-dark bg-dark navbar-expand-sm mb-4">
  <div className="container">
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink to="/" className="nav-link">
          Hangszerek
        </NavLink>
      </li>
      <li className="nav-item">
        <NavLink to="/new" className="nav-link">
          Új hangszer
        </NavLink>
      </li>
    </ul>
  </div>
</nav>
       <Routes>
         <Route path="/" element={<ListPage />} />
         <Route path="/new" element={<NewInstrument />} />
         <Route path="/single/:hangszerId" element={<SinglePage />} />
       </Routes>
    </Router>
    </>
  )
}

export default App;