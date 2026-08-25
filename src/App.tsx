import { JobsPage } from "./pages/JobsPage/JobsPage";
import "./App.css";
import { VacancyPage } from "./pages/VacancyPage/VacancyPage";
import { Routes, Route, Navigate } from "react-router-dom";
import { VacanciesLayout } from "./pages/VacanciesLayout/VacanciesLayout";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage.tsx";
import { AppLayout } from "./pages/AppLayout/AppLayout.tsx";
import { AboutMePage } from "./pages/AboutMePage/AboutMePage.tsx";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/vacancies" replace />} />

        <Route path="/about" element={<AboutMePage />} />

        <Route path="/vacancies" element={<VacanciesLayout />}>
          <Route index element={<Navigate to="moscow" replace />} />

          <Route path="moscow" element={<JobsPage city="Москва" />} />

          <Route
            path="petersburg"
            element={<JobsPage city="Санкт-Петербург" />}
          />
        </Route>

        <Route path="/vacancies/:id" element={<VacancyPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
