import { useEffect, useState } from "react";

export function App() {
  const [planeInfo, setPlaneInfo] = useState<string>("");
  const [simStatus, setSimStatus] = useState<boolean>(false);

  // useEffect(() => {
  //   (async function () {
  // const status = await api.simStatus();
  // setSimStatus(status);
  //   })();
  // }, [api]);

  return (
    <>
      <h1>💖 Hello World!</h1>
      <p>Welcome to your Electron application.</p>
      <p>Connected: {simStatus ? "TRUE" : "NOPE"}</p>
      <p>Plane model: {planeInfo} </p>
    </>
  );
}
