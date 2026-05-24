import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const AdminLayout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-50 font-inter">
      {/* SIDEBAR COM ESTADO DE RECOLHIMENTO */}
      <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      {/* CONTEÚDO PRINCIPAL COM TRANSIÇÃO DE MARGEM */}
      <main 
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          isCollapsed ? 'pl-0' : 'pl-0'
        }`}
      >
        <div className="p-8 md:p-12 lg:p-16 flex-1 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
