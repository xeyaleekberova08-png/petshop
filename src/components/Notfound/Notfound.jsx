import { Link } from "react-router-dom";
import "./notFound.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <h2 className="not-found__title">Page Not Found</h2>
      <p className="not-found__text">
        The page you are looking for doesn't exist or has been removed.
      </p>
      <Link to="/" className="not-found__btn">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
