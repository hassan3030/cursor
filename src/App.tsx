import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ProfileProvider } from './contexts/ProfileContext'
import ProfileView from './components/ProfileView'
import ProfileEdit from './components/ProfileEdit'
import Header from './components/Header'

function App() {
  return (
    <ProfileProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<ProfileView />} />
              <Route path="/edit" element={<ProfileEdit />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ProfileProvider>
  )
}

export default App