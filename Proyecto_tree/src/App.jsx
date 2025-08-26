import { Routes, Route, Link } from 'react-router-dom'
import { Home } from './pages/Home'
import { PropsPage } from './pages/PropsPage'
import { StatePage } from './pages/StatePage'
import { LifecyclePage } from './pages/LifecyclePage'
import { HooksPage } from './pages/HooksPage'
import { VirtualDOMPage } from './pages/VirtualDOMPage'
import { ReduxPage } from './pages/ReduxPage'

function App() {
  return (
    <div>
      <nav style={{ padding: "1rem", background: "Route" }}>
        <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/props" element={<PropsPage />} />
        <Route path="/state" element={<StatePage />} />
        <Route path="/lifecycle" element={<LifecyclePage />} />
        <Route path="/hooks" element={<HooksPage />} />
        <Route path="/virtual-dom" element={<VirtualDOMPage />} />
        <Route path="/Redux" element={<ReduxPage />} />
      </Routes>
      
      </nav>
    </div>
  );
}

export default App;


