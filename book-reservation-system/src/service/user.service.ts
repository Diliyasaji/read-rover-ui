import { axiosInstance } from "./interceptor/Interceptor";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const API = axiosInstance.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const setAuthToken = (token: string) => {
  API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};
export interface SignupPayload {
  firstName: string;
  lastName: string;
  role: string;
}

export const signUpAdmin = async (payload: SignupPayload) => {
  const response = await API.post("/users/signup", payload);
  return response.data;
};

export const signinAdmin = async () => {
  const response = await API.post("/users/signin");
  return response.data;
};

let skipNextAuthEffect = false;

export function setSkipNextAuthEffect() {
  skipNextAuthEffect = true;
}

export function consumeSkipNextAuthEffect() {
  if (skipNextAuthEffect) {
    skipNextAuthEffect = false;
    return true;
  }
  return false;
}