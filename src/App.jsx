import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Home from './pages/Home'
import MovieDetails from './components/MovieDetails'

// Protected route - redirects to login if not logged in
function PrivateRoute({ children }) {
    const user = localStorage.getItem('miniflixUser')
    return user ? children : <Navigate to="/login" />
}

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/signup" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
                <Route
                    path="/"
                    element={
                        <PrivateRoute>
                            <Home />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/movie/:id"
                    element={
                        <PrivateRoute>
                            <MovieDetails isPage={true} />
                        </PrivateRoute>
                    }
                />
                {/* Redirect any unknown route to login */}
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </Router>
    )
}

export default App
