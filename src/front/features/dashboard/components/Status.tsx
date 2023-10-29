import { useEffect, useState } from "react";
import { Box, Text } from "@chakra-ui/react";

const styles = {
  wrapper: {
    marginTop: 2,
    paddingTop: 1,
    borderTop: "1px solid #ccc",
  },
};

export const Status = () => {
  const [planeInfo, setPlaneInfo] = useState<string>("");
  const [simStatus, setSimStatus] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      const plane = await window.api.planeData();
      const status = await window.api.simStatus();
      console.log(plane);
      console.log(status);

      // setPlaneInfo(plane)
    })();
  }, [window.api]);

  return (
    <Box sx={styles.wrapper}>
      <Text>Connected: {simStatus ? "TRUE" : "NOPE"}</Text>
      <Text>Plane model: {planeInfo} </Text>
    </Box>
  );
};
