// src/NewConnections.jsx
export default function NewConnections() {
  const lowDensityZones = [
    { id: "Grid-101", customers: 12, potential: "High" },
    { id: "Grid-205", customers: 18, potential: "Medium" },
    { id: "Grid-309", customers: 7, potential: "High" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">New Connections</h2>
      <table className="table-auto border-collapse border border-gray-400 w-full text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-400 px-4 py-2">Zone/Grid ID</th>
            <th className="border border-gray-400 px-4 py-2">Current Customers</th>
            <th className="border border-gray-400 px-4 py-2">Potential Opportunity</th>
          </tr>
        </thead>
        <tbody>
          {lowDensityZones.map((zone, i) => (
            <tr key={i}>
              <td className="border border-gray-400 px-4 py-2">{zone.id}</td>
              <td className="border border-gray-400 px-4 py-2">{zone.customers}</td>
              <td className="border border-gray-400 px-4 py-2">{zone.potential}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
