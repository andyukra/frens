'use client';

import Snowfall from 'react-snowfall';

export default function Snow() {
  return (
    <Snowfall
      snowflakeCount={120}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
}