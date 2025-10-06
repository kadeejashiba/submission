import React from "react";
import aboutsection  from "./components/aboutsection.jsx";
import blogsection from "./components/blogsection.jsx";
import footer from "./components/footer.jsx";
import header from "./components/header.jsx";

function App() {
  return (
    <div className="App">
      <aboutsection />
      <blogsection />
      <footer/>
      <header/>
    </div>
  );
}

export default App;