import React from 'react';

const TestComponent = () => {
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      color: '#333',
      fontFamily: 'Arial, sans-serif' 
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>Test Component Working!</h1>
      <p>If you can see this, React is rendering correctly.</p>
      <div style={{ marginTop: '20px' }}>
        <h2 style={{ fontSize: '18px' }}>Checking Tailwind:</h2>
        <p className="text-blue-600 font-bold">This text should be blue and bold if Tailwind is working.</p>
      </div>
    </div>
  );
};

export default TestComponent;