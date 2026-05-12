import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Layout from './components/layout'

import About from './pages/about'
import Awards from './pages/awards'
import Education from './pages/education'
import Experience from './pages/experience'
import Interests from './pages/interests'
import Skills from './pages/skills'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path ="/" element ={ <Layout /> }>
          <Route index element ={ <About /> }/>
          <Route path ="experience" element ={ <Experience /> }/>
          <Route path ="education" element ={ < Education/> }/>
          <Route path ="skills" element ={ < Skills/> }/>
          <Route path ="interests" element ={ < Interests/> }/>
          <Route path ="awards" element ={ < Awards/> }/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
