import React from 'react';
import TestComponent from './components/TestComponent';

function App() {
  console.log('App component is rendering');
  
  return (
    <>
      {/* Test with inline styles first */}
      <div style={{ padding: '20px', backgroundColor: '#fff' }}>
        <h1 style={{ fontSize: '32px', color: '#333' }}>WeKnowDFW - Debug Mode</h1>
        <TestComponent />
      </div>
      
      {/* Test with Tailwind classes */}
      <div className="mt-8 p-4 bg-gray-100">
        <h2 className="text-2xl font-bold text-blue-600">Testing Tailwind CSS</h2>
        <p className="text-gray-700">If this has styling, Tailwind is working.</p>
      </div>
    </>
  );
}

export default App;