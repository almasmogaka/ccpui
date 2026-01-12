import { useState } from 'react';
import ShowOverlay from './ShowOverlay';

const TestComponent = () => {
  const [showOverlay, setShowOverlay] = useState(false);

  const openOverlay = () => {
    setShowOverlay(true);
  };

  const closeOverlay = () => {
    setShowOverlay(false);
  };

  return (
    <div>
      <button onClick={openOverlay}>Show Overlay</button>

      <ShowOverlay show={showOverlay} onClose={closeOverlay}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Overlay Content</h1>
          <p>This is the content of the overlay.</p>
          <button onClick={closeOverlay}>Close</button>
        </div>
      </ShowOverlay>
    </div>
  );
};

export default TestComponent;
