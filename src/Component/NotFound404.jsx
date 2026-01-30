import { Link } from "react-router-dom";

const NotFound404 = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
      <h1 className="display-1 text-danger">404</h1>
      <h3>Page Not Found</h3>
      <h3><Link to="/blogs">Back to Blogs</Link></h3>

      <p className="text-muted">
        The page you are looking for does not exist.
      </p>

      <Link to="/home" className="btn btn-primary mt-3">
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound404;
