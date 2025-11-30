import WeatherApp from './pages/WeatherApp'
import Result from './pages/Result'
import { MyProvider } from './components/WeatherContext'
import { Route, Routes, BrowserRouter } from 'react-router-dom'


function App() {

  return (
    <MyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WeatherApp />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </BrowserRouter>
    </MyProvider>
  );
}

export default App
