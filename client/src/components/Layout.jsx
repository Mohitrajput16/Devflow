
import { NavLink, Outlet } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Layout() {
    const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  navigate('/login');
};
    return (
        <div className="min-h-screen bg-slate-100 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white p-6">

                <h1 className="text-2xl font-bold text-indigo-400 mb-10">
                    DevFlow
                </h1>

                <nav className="space-y-3">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `block p-3 rounded-lg transition ${isActive
                                ? 'bg-indigo-600 text-white'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`
                        }
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/projects"
                        end
                        className={({ isActive }) =>
                            `block p-3 rounded-lg transition ${isActive
                                ? 'bg-indigo-600 text-white'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`
                        }
                    >
                        Projects
                    </NavLink>

                    <NavLink
                        to="/tasks"
                        end
                        className={({ isActive }) =>
                            `block p-3 rounded-lg transition ${isActive
                                ? 'bg-indigo-600 text-white'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`
                        }
                    >
                        My tasks
                    </NavLink>
                    <NavLink
                        to="/settings"
                        end
                        className={({ isActive }) =>
                            `block p-3 rounded-lg transition ${isActive
                                ? 'bg-indigo-600 text-white'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`
                        }
                    >
                        Settings
                    </NavLink>

                </nav>

                <p>User Profile</p>

                <button
  onClick={handleLogout}
  className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
>
  Logout
</button>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
                <header className="bg-white border-b p-5">
                    <p className="text-slate-600">Welcome to DevFlow</p>
                </header>

                <Outlet />
            </main>

        </div>
        
    );
}

export default Layout;
