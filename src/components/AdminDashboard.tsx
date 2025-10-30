import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Assume installed for API calls

interface Path {
  id: number;
  name: string;
  coords: [number, number][];
  verified: boolean;
}

const AdminDashboard: React.FC = () => {
  const [paths, setPaths] = useState<Path[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch unverified paths from backend (stub)
    axios.get('http://localhost:3001/paths?verified=false')
      .then(response => {
        setPaths(response.data);
        setLoading(false);
      })
      .catch(() => setLoading(false)); // Graceful error
  }, []);

  const verifyPath = (id: number) => {
    // POST to backend for verification
    axios.patch(`http://localhost:3001/paths/${id}`, { verified: true })
      .then(() => setPaths(paths.filter(p => p.id !== id)));
  };

  if (loading) return <div className="p-4">Loading paths...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard: Path Moderation</h1>
      <ul className="space-y-2">
        {paths.map(path => (
          <li key={path.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <span>{path.name} ({path.coords.length} points)</span>
            <button
              onClick={() => verifyPath(path.id)}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Verify
            </button>
          </li>
        ))}
      </ul>
      {paths.length === 0 && <p className="text-gray-500">No pending paths.</p>}
    </div>
  );
};

export default AdminDashboard;