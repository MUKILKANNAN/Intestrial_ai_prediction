import {
  LayoutDashboard,
  BarChart3,
  Zap
} from "lucide-react";

function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">

      <div className="logo">
        <div className="logo-icon">
          <Zap size={25} />
        </div>

        <div>
          <h2>PowerGuard-AI</h2>
          <span>Edge AI Smart Power Quality & Fault Detection System</span>
        </div>
      </div>

      <div className="menu">

        <button
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          <LayoutDashboard size={21} />
          Dashboard
        </button>

        <button
          className={page === "records" ? "active" : ""}
          onClick={() => setPage("records")}
        >
          <BarChart3 size={21} />
          Daily Records
        </button>

      </div>

      <div className="system-status">
        <div className="status-dot"></div>

        <div>
          <strong>System Online</strong>
          <small>Monitoring active</small>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;