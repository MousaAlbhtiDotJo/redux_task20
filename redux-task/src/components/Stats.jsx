import React from 'react';
import { useSelector } from 'react-redux';

const Stats = () => {
  
  
  const totalIncrements = useSelector((state) => state.counter.totalIncrements);
  
  
  const totalDecrements = useSelector((state) => state.counter.totalDecrements);

  return (
    <div className="p-4 border rounded shadow-sm text-center mt-4 bg-light">
      <h3>Live Statistics</h3>
      <div className="d-flex justify-content-around mt-3">
        <h5 className="text-success">
          Total Increments: {totalIncrements}
        </h5>
        <h5 className="text-danger">
          Total Decrements: {totalDecrements}
        </h5>
      </div>
    </div>
  );
};

export default Stats;