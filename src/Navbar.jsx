
function Navbar({ setPage }) {

  return (
    <nav className="navbar">

      <h2>My Profile</h2>

      <div>
        <button onClick={() => setPage("home")}>
          Home
        </button>

        <button onClick={() => setPage("contact")}>
          Contact
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
