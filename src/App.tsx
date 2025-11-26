import { BrowserRouter as Router } from 'react-router-dom'
import { ScrollProvider } from './contexts/ScrollContext'
import Navbar from './components/Navbar/Navbar'
import AppRoutes from './routes'

const App = () => {
  return (
    <Router>
      <ScrollProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <AppRoutes />
          </main>
        </div>
      </ScrollProvider>
    </Router>
  )
}

export default App
