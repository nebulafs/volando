import { useState } from 'react';
import { Login } from '../auth';

export const Landing = () => {
  const [planeInfo, setPlaneInfo] = useState<string>('');
  const [simStatus, setSimStatus] = useState<boolean>(false);

  return (
    <>
      <h1>🧑‍✈️ Hello Omega! 🚀</h1>
      <p>Connected: {simStatus ? 'TRUE' : 'NOPE'}</p>
      <p>Plane model: {planeInfo} </p>
      <Login />
    </>
  );
};
