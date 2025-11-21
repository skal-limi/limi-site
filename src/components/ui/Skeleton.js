import React from 'react';

export const Skeleton = ({
  className = '',
  height = '1rem',
  width = '100%',
  rounded = 'rounded',
  count = 1,
  circle = false,
  ...props
}) => {
  const elements = [];
  
  for (let i = 0; i < count; i++) {
    elements.push(
      <span
        key={i}
        className={`block bg-gray-200 animate-pulse ${circle ? 'rounded-full' : rounded} ${className}`}
        style={{
          height,
          width: circle ? height : width,
          ...(i > 0 && { marginTop: '0.5rem' })
        }}
        {...props}
      />
    );
  }

  return <>{elements}</>;
};

export const CardSkeleton = ({ className = '', count = 1 }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="p-4 border border-gray-200 rounded-lg shadow-sm">
          <Skeleton width="60%" height="1.5rem" className="mb-3" />
          <Skeleton width="80%" className="mb-2" />
          <Skeleton width="90%" className="mb-2" />
          <Skeleton width="70%" />
        </div>
      ))}
    </div>
  );
};

export const FormSkeleton = () => (
  <div className="space-y-4">
    <div className="space-y-2">
      <Skeleton width="30%" height="1.25rem" />
      <Skeleton height="2.5rem" className="rounded-md" />
    </div>
    <div className="space-y-2">
      <Skeleton width="30%" height="1.25rem" />
      <Skeleton height="2.5rem" className="rounded-md" />
    </div>
    <div className="space-y-2">
      <Skeleton width="30%" height="1.25rem" />
      <Skeleton height="8rem" className="rounded-md" />
    </div>
    <Skeleton width="30%" height="2.5rem" className="rounded-md mt-4" />
  </div>
);
