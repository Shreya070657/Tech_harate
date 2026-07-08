import { Routes, Route } from "react-router-dom";
import Masterclass2 from "./Masterclass2";
import Aboutclass2 from "./Aboutclass2";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Masterclass2 />} />
      <Route path="/about" element={<Aboutclass2 />} />
    </Routes>
  );
}
export default App;