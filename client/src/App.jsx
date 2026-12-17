import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Layout from './components/Layout';

import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import ProjectDetails from './pages/ProjectDetails';

function App() {
  return (

    <BrowserRouter>
      <Routes>

        {/* Shared application layout */}
        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/settings" element={<Settings />} />
          <Route
            path="/projects/:projectId"
            element={<ProjectDetails />}
          />
        </Route>

        {/* Authentication pages without sidebar */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      </Routes>
    </BrowserRouter>

  );
}

export default App;