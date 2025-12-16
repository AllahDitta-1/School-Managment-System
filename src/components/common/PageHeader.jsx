import React from 'react';
import Breadcrumbs from './Breadcrumbs'; // Using the component we made earlier

const PageHeader = ({ title, actions }) => {
  return (
    <div className="mb-6">
      {/* 1. Breadcrumbs Trail */}
      <div className="mb-2">
        <Breadcrumbs />
      </div>

      {/* 2. Title and Action Buttons Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {title}
        </h1>
        
        {/* Buttons passed from parent page go here */}
        {actions && (
          <div className="flex items-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;