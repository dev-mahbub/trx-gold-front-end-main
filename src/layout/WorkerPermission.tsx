"use client";
import { useEffect } from "react";
import { useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import { currentUserToken } from "@/redux/features/auth/authSlice";
import { verifyToken } from "@/lib/utils/verifyToken";
import { TUser } from "@/types";

const WorkerPermission = ({ children }: { children: React.ReactNode }) => {
  const token = useAppSelector(currentUserToken);
  const user = verifyToken(token as string) as TUser;
  const router = useRouter();
  useEffect(() => {
    if (token && user) {
      if (user.role === "admin" || user.role === "user") {
        router.push("/403-page");
      }
    }
  }, [token, user, router]);

  if (token && user?.role === "worker") {
    return <>{children}</>;
  }

  return null;
};

export default WorkerPermission;
