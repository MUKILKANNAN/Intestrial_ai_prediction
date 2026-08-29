import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import DailyRecords from "./pages/DailyRecords";

import "./App.css";

function App() {

  const [page, setPage] = useState("dashboard");

  return (

    <div className="app">

      <Sidebar
        page={page}
        setPage={setPage}
      />

      <div className="content">

        {page === "dashboard" && (
          <Dashboard />
        )}

        {page === "records" && (
          <DailyRecords />
        )}

      </div>

    </div>

  );
}

export default App;