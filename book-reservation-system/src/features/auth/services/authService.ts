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
    localStorage.setItem("token", token);
    setAuthToken(token);
  }

  return response.data;
};
