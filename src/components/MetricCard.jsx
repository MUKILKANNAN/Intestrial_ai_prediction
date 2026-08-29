import {
  Zap,
  Activity,
  Plug,
  BatteryCharging,
  Radio
} from "lucide-react";

const icons = {
  voltage: Zap,
  current: Activity,
  power: Plug,
  energy: BatteryCharging,
  frequency: Radio
};

function MetricCard({ type, title, value, unit }) {
  const Icon = icons[type];

  return (
    <div className={`metric-card ${type}`}>
      <div className="metric-icon">
        <Icon size={42} />
      </div>

      <div className="metric-info">
        <h3>{title}</h3>

        <div className="metric-value">
          {value}
          <span>{unit}</span>
        </div>
      </div>
    </div>
  );
}

export default MetricCard;