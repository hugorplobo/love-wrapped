import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Start from "./pages/start/start";
import "./index.css";
import Dashboard from "./pages/dashboard/dashboard";
import Stories from "./pages/stories/stories";
import { PlayerProvider } from "./components/player/playerContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PlayerProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/stories/:stories" element={<Stories />} />
        </Routes>
      </BrowserRouter>
    </PlayerProvider>
  </StrictMode>,
);
