import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AdminRoutes from "./routes/AdminRoutes";
import UserRoutes from "./routes/UserRoutes";

function App() {
  return (
    <BrowserRouter>
      <UserRoutes />
      <AdminRoutes />
    </BrowserRouter>
  );
}

export default App;
