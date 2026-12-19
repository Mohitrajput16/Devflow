
import { useEffect } from 'react';
import API from '../services/api';

function Dashboard() {
  useEffect(() => {
    const testConnection = async () => {
      try {
        const response = await API.get('/projects');
        console.log('Projects:', response.data);
      } catch (error) {
        console.error(
          'API Error:',
          error.response?.data || error.message
        );
      }
    };

    testConnection();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        DevFlow Dashboard
      </h1>

      <p className="mt-2 text-slate-500">
        Manage your projects and tasks from one place.
      </p>
    </div>
  );
}

export default Dashboard;
