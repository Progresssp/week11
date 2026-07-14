import { Link } from "react-router";

function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Wrong Drawer</p>
      <div className="stamp">404</div>
      <p>
        This page isn't in the catalog. Head back to the index and try
        again.
      </p>
      <Link to="/" className="back-button">
        Back to full index
      </Link>
    </div>
  );
}

export default NotFound;
