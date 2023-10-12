import { ILogin } from "../types/auth";
import { base } from "./base";

export const login = (data: ILogin) => base.post("/v1/signIn", data);
