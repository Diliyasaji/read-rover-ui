import { axiosInstance, setAuthToken } from "../../../service/interceptor/Interceptor";
import { mapRoleToEnum } from "../../../utils/roleMapper";  
import { normalizeUser } from "./utils/userNormalizer";

export interface SignupPayload {
  firstName: string;
  lastName: string;
  role: string;
}

export const signUpAdmin = async (payload: SignupPayload) => {
  const response = await axiosInstance.post("/v1/auth/signup", payload);
  const data = response.data;

  return normalizeUser(data);

};
export const signinAdmin = async () => {
  const response = await axiosInstance.post("/v1/auth/signin");
  const data = response.data;

  const { token } = data;

  if (token) {
    setAuthToken(token);
  }

  const normalizedUser = {
    ...data,
    role: mapRoleToEnum(data.role),
  };

  return normalizedUser;
};

 