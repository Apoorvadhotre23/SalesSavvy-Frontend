import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound, House, Package, UserRoundPen, LogOut } from "lucide-react";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch("http://localhost:8080/api/users/me", {
          method: "GET",
          credentials: "include",
        });

        if (response.status === 401) {
          setSessionExpired(true);
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to fetch profile");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");

    try {
      const response = await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed. Please try again.");
      }

      navigate("/home", { replace: true });
    } catch (err) {
      setLogoutError(err.message);
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return <p className="profile-message">Loading profile...</p>;
  }

  if (sessionExpired) {
  return (
    <div className="profile-session-expired">
      <h2>Session Expired</h2>
      <p>Your session has expired. Please log in again to continue.</p>

      <button
        type="button"
        onClick={() => navigate("/login", { replace: true })}
      >
        Login
      </button>
    </div>
  );
}

if (error) {
  return <p className="profile-message profile-error">{error}</p>;
}

  return (
    <div className="profile-page">
      <div className="profile-menu">
        <div className="profile-user">
          <div className="profile-avatar">
            <UserRound size={42} />
          </div>

          <div className="profile-user-info">
            <h2>{user.username}</h2>
            <p>{user.role}</p>
            <span className="profile-user-email">{user.email}</span>
          </div>
        </div>

        <div className="profile-menu-items">
          <button
            type="button"
            className="profile-menu-item"
            onClick={() => navigate("/home")}
          >
            <House size={20} />
            <span>Home</span>
          </button>

          <button
            type="button"
            className="profile-menu-item"
            onClick={() => navigate("/my-orders")}
          >
            <Package size={20} />
            <span>My Orders</span>
          </button>

          <button
            type="button"
            className="profile-menu-item"
            onClick={() => navigate("/update-profile")}
          >
            <UserRoundPen size={20} />
            <span>Update Profile</span>
          </button>

          <button
            type="button"
            className="profile-menu-item profile-logout-item"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={20} />
            <span>{loggingOut ? "Logging out..." : "Logout"}</span>
          </button>
        </div>

        {logoutError && <p className="profile-logout-error">{logoutError}</p>}
      </div>
    </div>
  );
}

export default Profile;
