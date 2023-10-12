import { useEffect, useState } from "react";
import { Login } from "./features/auth";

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
      <h1>🧑‍✈️ Hello Omega! 🚀</h1>
      <p>Connected: {simStatus ? "TRUE" : "NOPE"}</p>
      <p>Plane model: {planeInfo} </p>
      <Login />
    </>
  );
}
