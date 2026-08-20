import { JobsPage } from "./pages/JobsPage/JobsPage";
import "./App.css";
import { VacancyPage } from "./pages/VacancyPage/VacancyPage";
import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/vacancies" replace />} />
      <Route path="/vacancies" element={<JobsPage />} />
      <Route path="/vacancies/:id" element={<VacancyPage />} />
    </Routes>
  );
}

export default App;
