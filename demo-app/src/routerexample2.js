import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams
} from "react-router-dom";

function Home() {
  return <h2>Home</h2>;
}

function About() {
  return <h2>About</h2>;
}

function Topic() {
  const { topicId } = useParams();
  return <h3>Requested topic ID: {topicId}</h3>;
}

function Topics() {
  return (
    <div>
      <h2>Topics</h2>
      <ul>
        <li>
          <Link to="cats">Cats</Link>
        </li>
        <li>
          <Link to="dogs">Dogs</Link>
        </li>
      </ul>

      <Routes>
        <Route index element={<h3>Please select a topic.</h3>} />
        <Route path=":topicId" element={<Topic />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/topics">Topics</Link></li>
        </ul>

        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/topics/*" element={<Topics />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}