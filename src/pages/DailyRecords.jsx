import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const monthlyData = [
  {
    month: "Jan",
    voltage: 239.8,
    current: 0.71,
    energy: 72
  },
  {
    month: "Feb",
    voltage: 241.1,
    current: 0.76,
    energy: 84
  },
  {
    month: "Mar",
    voltage: 240.4,
    current: 0.69,
    energy: 68
  },
  {
    month: "Apr",
    voltage: 241.6,
    current: 0.82,
    energy: 91
  },
  {
    month: "May",
    voltage: 240.9,
    current: 0.88,
    energy: 96
  },
  {
    month: "Jun",
    voltage: 239.7,
    current: 0.79,
    energy: 81
  },
  {
    month: "Jul",
    voltage: 241.3,
    current: 0.91,
    energy: 103
  },
  {
    month: "Aug",
    voltage: 240.8,
    current: 0.82,
    energy: 86
  }
];

function DailyRecords() {
  return (
    <main className="page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <p className="small-title">
            ENERGY ANALYTICS
          </p>

          <h1>Monthly Monitoring</h1>

          <p>
            Monitor and compare electrical performance
            across different months
          </p>
        </div>

        <div className="date-box">
          2026
        </div>

      </div>


      {/* SUMMARY CARDS */}

      <div className="summary-grid">

        <div className="summary-card">

          <span>
            AVG. VOLTAGE
          </span>

          <strong>
            240.8 V
          </strong>

          <small className="summary-sub">
            August 2026
          </small>

        </div>


        <div className="summary-card">

          <span>
            AVG. CURRENT
          </span>

          <strong>
            0.82 A
          </strong>

          <small className="summary-sub">
            August 2026
          </small>

        </div>


        <div className="summary-card">

          <span>
            ENERGY CONSUMPTION
          </span>

          <strong>
            86 kWh
          </strong>

          <small className="summary-sub">
            August 2026
          </small>

        </div>

      </div>


      {/* ENERGY CONSUMPTION */}

      <div className="chart-card full-width">

        <div className="chart-title">

          <div>
            <h2>
              Monthly Electricity Consumption
            </h2>

            <p>
              Total energy consumed in each month
            </p>
          </div>

          <strong>
            kWh
          </strong>

        </div>


        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <BarChart data={monthlyData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#24364a"
            />

            <XAxis
              dataKey="month"
              stroke="#8fa7ba"
            />

            <YAxis
              stroke="#8fa7ba"
            />

            <Tooltip
              contentStyle={{
                background: "#0b1b2a",
                border: "1px solid #00e5ff",
                borderRadius: "8px",
                color: "#ffffff"
              }}
            />

            <Bar
              dataKey="energy"
              fill="#00A8E8"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* VOLTAGE + CURRENT */}

      <div className="charts-grid">


        {/* VOLTAGE */}

        <div className="chart-card">

          <div className="chart-title">

            <div>

              <h2>
                Monthly Voltage
              </h2>

              <p>
                Average voltage comparison
              </p>

            </div>

            <strong>
              V
            </strong>

          </div>


          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <LineChart data={monthlyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#24364a"
              />

              <XAxis
                dataKey="month"
                stroke="#8fa7ba"
              />

              <YAxis
                stroke="#8fa7ba"
                domain={["auto", "auto"]}
              />

              <Tooltip
                contentStyle={{
                  background: "#0b1b2a",
                  border: "1px solid #00e5ff",
                  borderRadius: "8px"
                }}
              />

              <Line
                type="monotone"
                dataKey="voltage"
                stroke="#00E5FF"
                strokeWidth={3}
                dot={{ r: 5 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>


        {/* CURRENT */}

        <div className="chart-card">

          <div className="chart-title">

            <div>

              <h2>
                Monthly Current
              </h2>

              <p>
                Average current comparison
              </p>

            </div>

            <strong>
              A
            </strong>

          </div>


          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <LineChart data={monthlyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#24364a"
              />

              <XAxis
                dataKey="month"
                stroke="#8fa7ba"
              />

              <YAxis
                stroke="#8fa7ba"
              />

              <Tooltip
                contentStyle={{
                  background: "#0b1b2a",
                  border: "1px solid #00a8e8",
                  borderRadius: "8px"
                }}
              />

              <Line
                type="monotone"
                dataKey="current"
                stroke="#00A8E8"
                strokeWidth={3}
                dot={{ r: 5 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* MONTHLY TABLE */}

      <div className="table-card">

        <div className="table-header">

          <h2>
            Monthly Comparison
          </h2>

          <p>
            Electrical measurements recorded
            throughout 2026
          </p>

        </div>


        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>MONTH</th>
                <th>AVG. VOLTAGE</th>
                <th>AVG. CURRENT</th>
                <th>ENERGY USAGE</th>
              </tr>

            </thead>


            <tbody>

              {monthlyData.map((item, index) => (

                <tr key={index}>

                  <td>
                    {item.month} 2026
                  </td>

                  <td>
                    {item.voltage} V
                  </td>

                  <td>
                    {item.current} A
                  </td>

                  <td>
                    {item.energy} kWh
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>


      {/* INSIGHT */}

      <div className="insight-card">

        <div className="insight-icon">
          ⚡
        </div>

        <div>

          <h3>
            Energy Consumption Insight
          </h3>

          <p>
            July recorded the highest electricity
            consumption at 103 kWh, while March
            recorded the lowest at 68 kWh.
          </p>

        </div>

      </div>

    </main>
  );
}

export default DailyRecords;