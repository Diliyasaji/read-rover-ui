import { axiosInstance, setAuthToken } from "../../../service/interceptor/Interceptor";
export interface SignupPayload {
  firstName: string;
  lastName: string;
  role: string;
}

export const signUpAdmin = async (payload: SignupPayload) => {
  const response = await axiosInstance.post("/users/signup", payload);
  return response.data;
};

export const signinAdmin = async () => {
  const response = await axiosInstance.post("/users/signin");
  const { token } = response.data;

  if (token) {
    setAuthToken(token);
  }

  return response.data;
};
let canSkipSignIn = false;

export function setSkipSignIn() {
  canSkipSignIn = true;
}

export function consumeSkipNextAuthEffect() {
  if (canSkipSignIn) {
    canSkipSignIn = false;
    return true;
  }
  return false;
}