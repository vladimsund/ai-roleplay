import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ROUTES, Header } from "@/shared";
import { Home, Character } from "@/pages";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.CHARACTER} element={<Character />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
