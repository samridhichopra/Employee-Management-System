import React from 'react';

const Loader = ({ fullPage }) => (
  <div
    style={
      fullPage
        ? { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }
        : { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '30px' }
    }
  >
    <div className="spinner" />
  </div>
);

export default Loader;
