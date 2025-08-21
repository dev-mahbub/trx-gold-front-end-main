// hooks/useUserProfile.ts
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { currentUserToken } from "@/redux/features/auth/authSlice";
import { verifyToken } from "@/lib/utils/verifyToken";
import { TUser } from "@/types";

type RoleComponentMap = {
  [key: string]: JSX.Element; // Mapping of roles to components
};

export const useRoleBaseComponentRender = (roleComponentMap: RoleComponentMap) => {
  const token = useAppSelector(currentUserToken);
  const router = useRouter();
  const [user, setUser] = useState<TUser | null>(null);

  useEffect(() => {
    if (!token || typeof token !== "string") {
      router.replace("/");
    } else {
      const decodedUser = verifyToken(token) as TUser;
      setUser(decodedUser);
    }
  }, [token, router]);

  const renderComponent = () => {
    if (!user || !roleComponentMap[user.role]) {
      return null; // Return null if user or corresponding component is not found
    }
    return roleComponentMap[user.role]; // Render the component based on user role
  };

  return { renderComponent, user };
};
