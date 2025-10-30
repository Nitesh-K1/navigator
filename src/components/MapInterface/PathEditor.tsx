import React, { useState } from 'react';

interface PathEditorProps {
  onSave: (path: { coords: [number, number][]; name: string; color: string; verified: boolean }) => void;
}

const PathEditor: React.FC<PathEditorProps> = ({ onSave }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [pathPoints, setPathPoints] = useState<[number, number][]>([]);
  const [pathName, setPathName] = useState('');

  const toggleEditor = () => setIsOpen(!isOpen);

  const savePath = () => {
    if (pathPoints.length < 2) {
      alert('Need at least 2 points for a path.');
      return;
    }
    onSave({
      coords: pathPoints,
      name: pathName || 'Unnamed Path',
      color: '#3B82F6',
      verified: false,
    });
    setPathPoints([]);
    setPathName('');
    toggleEditor();
  };

  // In full impl, integrate with map clicks to add points
  const addSamplePoint = () => {
    setPathPoints([...pathPoints, [51.5, -0.1]]); // Sample for demo
  };

  return (
    <div className={`fixed bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg transition-all duration-300 ${isOpen ? 'w-80' : 'w-0 opacity-0'}`}>
      <button onClick={toggleEditor} className="mb-2 text-blue-500 hover:underline">
        {isOpen ? 'Close' : '✏️ Add Path'}
      </button>
      {isOpen && (
        <>
          <input
            type="text"
            placeholder="Path Name (e.g., Hidden Trail)"
            value={pathName}
            onChange={(e) => setPathName(e.target.value)}
            className="w-full p-2 border rounded mb-2"
          />
          <p className="mb-2">Points: {pathPoints.length}</p>
          <button onClick={addSamplePoint} className="bg-gray-500 text-white px-3 py-1 rounded mr-2 text-sm">
            Add Sample Point
          </button>
          <button onClick={savePath} className="bg-blue-500 text-white px-4 py-2 rounded">
            Save Path
          </button>
        </>
      )}
    </div>
  );
};

export default PathEditor;