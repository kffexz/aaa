import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import TemaTCCPage from "./pages/TemaTCCPage";
import TimeTccPage from "./pages/TimeTccPage";
import LoginPage from "./pages/LoginPage";

export default function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/tema" element={<TemaTCCPage />} />
        <Route path="/time" element={<TimeTccPage />} />
        <Route
          path="/"
          element={
            <TemaTCCPage />} />
      </Routes>
    </div>
  );
}
