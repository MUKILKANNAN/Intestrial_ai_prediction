import { useEffect, useState } from "react";
import MetricCard from "../components/MetricCard";

function Dashboard() {

  const [data, setData] = useState({
    voltage: 241.0,
    current: 0.03,
    power: 4.4,
    energy: 0.009,
    frequency: 50.1
  });

  useEffect(() => {

    const interval = setInterval(() => {

      setData(prev => ({
        voltage: Number((241 + (Math.random() - 0.5) * 2).toFixed(1)),

        current: Number(
          Math.max(0, 0.03 + (Math.random() - 0.5) * 0.01).toFixed(2)
        ),

        power: Number(
          Math.max(0, 4.4 + (Math.random() - 0.5) * 0.5).toFixed(1)
        ),

        energy: Number(
          (prev.energy + 0.00001).toFixed(5)
        ),

        frequency: Number(
          (50 + (Math.random() - 0.5) * 0.2).toFixed(1)
        )
      }));

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (
    <main className="page">

      <div className="page-header">

        <div>
          <p className="small-title">REAL-TIME MONITORING</p>

          <h1>Power Dashboard</h1>

          <p>
            Monitor your electrical system in real time
          </p>
        </div>

        <div className="live-badge">
          <span></span>
          LIVE
        </div>

      </div>


      <div className="metrics-grid">

        <MetricCard
          type="voltage"
          title="VOLTAGE"
          value={data.voltage}
          unit="V"
        />

        <MetricCard
          type="current"
          title="CURRENT"
          value={data.current}
          unit="A"
        />

        <MetricCard
          type="power"
          title="POWER"
          value={data.power}
          unit="W"
        />

        <MetricCard
          type="energy"
          title="ENERGY"
          value={data.energy}
          unit="kWh"
        />

        <MetricCard
          type="frequency"
          title="FREQUENCY"
          value={data.frequency}
          unit="Hz"
        />

      </div>


      <div className="info-section">

        <div className="info-card">

          <h2>System Status</h2>

          <div className="status-row">
            <span>Voltage Status</span>
            <strong className="normal">NORMAL</strong>
          </div>

          <div className="status-row">
            <span>Current Status</span>
            <strong className="normal">NORMAL</strong>
          </div>

          <div className="status-row">
            <span>Frequency</span>
            <strong className="normal">STABLE</strong>
          </div>

        </div>


        <div className="info-card">

          <h2>Power Quality</h2>

          <div className="quality-meter">

            <div className="quality-circle">
              98%
            </div>

            <div>
              <h3>Excellent</h3>
              <p>Power quality is within safe limits.</p>
            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Dashboard;