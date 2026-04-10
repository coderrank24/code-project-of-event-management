import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>EVENT MANAGEMENT</h1>
      <Link to="/internal">Internal Events</Link><br/>
      <Link to="/external">External Events</Link>
    </div>
  );
}

function Internal() {
  return <h1>Internal Events Page</h1>;
}

function External() {
  return <h1>External Events Page</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/internal" element={<Internal />} />
        <Route path="/external" element={<External />} />
      </Routes>
    </BrowserRouter>
  );
}