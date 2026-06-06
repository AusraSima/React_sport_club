import { NavLink } from "react-router";

function NavBar() {
  return (
    <nav className="navbar flex justify-center items-center">
      <div>
        <NavLink to="/" className="bg-blue-300 m-4 p-3 rounded-xl">
          Home page
        </NavLink>
      </div>
      <div>
        <NavLink
          to="/memberslist"
          className="bg-blue-300 m-4 p-3  rounded-xl"
        >
          List of members
        </NavLink>
      </div>
      <div>
        <NavLink
          to="/registration"
          className="bg-blue-300 m-4 p-3  rounded-xl"
        >
          Registration
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
