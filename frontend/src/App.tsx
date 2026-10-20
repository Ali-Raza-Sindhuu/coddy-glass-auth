import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ApiError, authApi, type AuthUser } from "./api/auth";
import LoginPage from "./pages/LoginPage";
import WelcomePage from "./pages/WelcomePage";

function AppRoutes() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [serviceError, setServiceError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    authApi.me()
      .then((current) => { if (active) setUser(current); })
      .catch((error: unknown) => {
        if (!active) return;
        setUser(null);
        setServiceError(!(error instanceof ApiError && error.status === 401));
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [attempt]);

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  if (loading) return <div className="page-loading" role="status"><span className="page-loading__mark">p<span>.</span></span><span>Preparing your space</span></div>;

  if (serviceError) return <main className="page-loading">
    <span className="page-loading__mark">p<span>.</span></span>
    <p role="alert">We couldn’t connect. Please try again.</p>
    <button className="google-button" type="button" onClick={() => {
      setLoading(true);
      setServiceError(false);
      setAttempt((value) => value + 1);
    }}>Try again</button>
  </main>;

  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/welcome" replace /> : <LoginPage />} />
    <Route path="/welcome" element={user ? <WelcomePage user={user} onLogout={logout} /> : <Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to={user ? "/welcome" : "/login"} replace />} />
  </Routes>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
