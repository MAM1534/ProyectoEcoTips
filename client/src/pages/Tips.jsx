import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TipCard from '../components/TipCard';

function Tips() {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    axios.get('/api/tips').then(res => setTips(res.data));
  }, []);

  return (
    <div className="tips-page">
      <h2>Todos los EcoTips</h2>
      {tips.map(tip => <TipCard key={tip._id} tip={tip} />)}
    </div>
  );
}

export default Tips;
