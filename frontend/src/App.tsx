import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="text-6xl">Vite + React</h1>
      <div className="m-2 flex bg-blue-200 p-4 text-red-500"></div>
      <button className="bg-sky-500 px-4 py-2 text-white hover:bg-sky-800 sm:px-8 sm:py-3">
        ...
      </button>
    </>
  );
}

export default App;
