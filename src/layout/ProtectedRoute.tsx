"use client";
import { useEffect } from "react";
import {
  currentUserToken,
} from "@/redux/features/auth/authSlice";
import { useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = useAppSelector(currentUserToken);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.replace("/");
    }
  }, [token, router]);

  return token ? children : null;
};

export default ProtectedRoute;
