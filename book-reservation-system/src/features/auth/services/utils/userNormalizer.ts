import { mapRoleToEnum } from "../../../../utils/roleMapper";
import { User } from "../../types/authTypes";

export const normalizeUser = (data: User): User => {
  return {
    ...data,
    role: mapRoleToEnum(data.role),
  };
};
