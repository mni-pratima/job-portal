import React, { useEffect } from 'react';
import { ring } from 'ldrs';

ring.register();

const Spinner = ({ loading }) => {
  if (!loading) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <l-ring
        size="150"
        stroke="8"
        bg-opacity="0"
        speed="2"
        color="#4338ca"
      />
    </div>
  );
}

export default Spinner