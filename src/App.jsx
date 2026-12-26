
import { useState } from "react";

import Navbar from "./Navbar";
import Home from "./Home";
import Contact from "./Contact";

function App() {

  const [page, setPage] = useState("home");

  return (
    <div>

      <Navbar setPage={setPage} />

      {page === "home" ? (
        <Home />
      ) : (
        <Contact />
      )}

    </div>
  );
}

export default App;
