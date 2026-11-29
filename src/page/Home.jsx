import { useAuth } from "../context/AuthContext";

const Home = () => {

  const { user, token, logout } = useAuth();

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <h2>Welcome to Home Page</h2>

        <p>
          Login Email: <strong>{user?.email}</strong>
        </p>

        <hr />

        <h5>Authentication Details</h5>

        <p>
          Authentication Status:{" "}
          <span className="text-success">
            Authenticated
          </span>
        </p>

        <p>
          Token: <code>{token}</code>
        </p>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default Home;