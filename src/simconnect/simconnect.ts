import { tryConnect } from "./connectToSim";

export function simConnect() {
  tryConnect();
  // openSim("Volando", Protocol.KittyHawk)
  //   .then((recv) => {
  //     // console.log("Connected to", recv.recvOpen.applicationName);
  //     console.log("trying");
  //   })
  //   .catch((error) => {
  //     console.error(error);
  //   });
}
