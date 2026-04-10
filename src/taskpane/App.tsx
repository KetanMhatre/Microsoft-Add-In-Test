import * as React from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogin = (email: string, password: string) => {
    // fake authentication
    if (email === "admin@test.com" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials\nTry:\nadmin@test.com / 1234");
    }
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={() => setIsLoggedIn(false)} />;
  }

  return <Login onLogin={handleLogin} />;
}
