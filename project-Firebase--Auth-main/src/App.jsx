import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/config";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Register from "./components/Register";
import Service from "./components/Service";
import Menu from "./components/Menu";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center", justifyContent:'center', background:"#6f4e37", height: "100vh", display: "flex", alignItems: "center",font:
"30px Arial", color:"#fff"
     }}>Loading...</div>;
  }

  return (
    <>
      {user && <Header />}

      <Routes>
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/home" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/home" />}
        />

        <Route
          path="/"
          element={<Navigate to={user ? "/home" : "/login"} />}
        />
        <Route
          path="/home"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/about"
          element={user ? <About /> : <Navigate to="/login" />}
        />
        <Route
          path="/contact"
          element={user ? <Contact /> : <Navigate to="/login" />}
        />
        <Route
          path="/service"
          element={user ? <Service /> : <Navigate to="/login" />}
        />
        <Route
          path="/menu"
          element={user ? <Menu /> : <Navigate to="/login" />}
        />

        <Route
          path="*"
          element={<Navigate to={user ? "/home" : "/login"} />}
        />
      </Routes>

      {user && <Footer />}
    </>
  );
};

export default App;
