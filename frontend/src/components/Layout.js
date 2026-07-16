import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ title, children }) => (
  <div className="app-shell">
    <Sidebar />
    <main className="main-content">
      <Navbar title={title} />
      {children}
    </main>
  </div>
);

export default Layout;
