import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";

import DocsLayout from "./layouts/DocsLayout";
import Home from "./pages/Home/Home";
import GeneralTrinity from "./pages/trinity/General/GeneralTrinity";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DocsLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/general-trinity"
            element={<GeneralTrinity />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
