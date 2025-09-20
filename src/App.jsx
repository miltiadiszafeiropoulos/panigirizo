import { Routes, Route, BrowserRouter } from "react-router";
import { GlobalStyles } from "./components/styles/global/GlobalStyles.styled";
import { Theme } from "./Theme";
// 404
import { NotFound } from "./pages/home/NotFound";

// flags
import 'flag-icons/css/flag-icons.min.css';


// HOME
import { Home } from "./pages/home/Home";

function App() {

  return (
    <BrowserRouter>
      <Theme>
        {/* global CSS */}
        <GlobalStyles />
        <Routes>
          {/* Private Routes */}
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Theme>
    </BrowserRouter>
  );
}

export default App;
