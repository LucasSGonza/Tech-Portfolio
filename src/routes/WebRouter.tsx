import { Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages";
import { ROUTES, SECTION_IDS } from "@/util";

const WebRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      {/* Caminhos da versão com três páginas: levam à seção correspondente. */}
      <Route
        path={ROUTES.tech}
        element={<Navigate to={{ pathname: ROUTES.home, hash: `#${SECTION_IDS.tech}` }} replace />}
      />
      <Route
        path={ROUTES.projects}
        element={
          <Navigate to={{ pathname: ROUTES.home, hash: `#${SECTION_IDS.projects}` }} replace />
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
};

export default WebRouter;
