import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@mui/material';
import './App.css';
import BulbiTable, { JsonObject } from './BulbiTable';
import jsonData from './data.json';

function Bulbi() {
  const [data, setData] = useState<JsonObject[]>(jsonData);
  const handleFileUpload = async () => {
    try {
      const fileContent = await window.electron.openFile();
      if (fileContent) {
        setData(fileContent);
      }
    } catch (error) {
      console.error('Error reading file:', error);
    }
  };

  return (
    <div>
      <Button onClick={handleFileUpload}>Import JSON</Button>
      <BulbiTable data={data} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Bulbi />} />
      </Routes>
    </Router>
  );
}