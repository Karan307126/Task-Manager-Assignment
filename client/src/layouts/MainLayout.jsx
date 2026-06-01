import { Outlet, Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

const MainLayout = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <nav className="navbar">
        <Link to="/">Task Manager</Link>

        <div>
          {user?.name}

          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
