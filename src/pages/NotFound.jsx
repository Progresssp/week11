import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container">

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link
        className="home-link"
        to="/"
      >
        Go Back Home
      </Link>

    </div>
  );
}

export default NotFound;