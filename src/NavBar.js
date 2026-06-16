import { NavLink } from "react-router-dom";
import { useContext } from "react";
import UserContext from "./UserContext";

function NavBar({ logout }) {
  const { currentUser } = useContext(UserContext);

  return (
    <nav className="NavBar">
      <NavLink to="/" className="NavBar-brand">
        Jobly
      </NavLink>

      <div className="NavBar-links">
        {currentUser ? (
          <>
            <NavLink to="/companies">Companies</NavLink>
            <NavLink to="/jobs">Jobs</NavLink>
            <NavLink to="/profile">Profile</NavLink>

            <NavLink to="/" onClick={logout}>
              Logout {currentUser.username}
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Signup</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;