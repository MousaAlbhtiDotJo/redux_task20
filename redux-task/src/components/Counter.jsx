import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from '../redux/counterSlice';

const Counter = () => {
  const count = useSelector((state) => state.counter.value);

  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);

  return (
    <div className="p-4 border rounded shadow-sm text-center mt-5">
      <h2>Counter: {count}</h2>

      <div className="mt-3">
        <button
          className="btn btn-success me-2"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>

        <button
          className="btn btn-danger me-2"
          onClick={() => dispatch(decrement())}
          disabled={count === 0}
        >
          Decrement
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>

      <div className="mt-4 d-flex justify-content-center">
        <input
          type="number"
          className="form-control w-25 me-2"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button
          className="btn btn-primary"
          onClick={() => dispatch(incrementByAmount(amount))}
        >
          Add Amount
        </button>
      </div>
    </div>
  );
};

export default Counter;