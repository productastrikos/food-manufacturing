import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, useState } from "react";
import ShellLayout from "./ShellLayout";
import { routes } from "./routes";
import Modal from "../components/ui/Modal";
import LoginPage from "../components/LoginPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("kiln_authenticated") === "true"
  );

  const handleLogin = () => {
    sessionStorage.setItem("kiln_authenticated", "true");
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-gray-600">Loading...</div>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<ShellLayout />}>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<route.element />} />
            ))}
          </Route>
        </Routes>
        <Modal />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
