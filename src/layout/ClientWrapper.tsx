"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Preloader from "@/components/common/Preloader"; 

const ClientWrapper = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false); 
  const [lastPath, setLastPath] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);

    const handleOffline = () => {
      if (isMounted) {
        setLastPath(window.location.pathname); 
        router.push("/offline");
      }
    };

    const handleOnline = () => {
      if (lastPath) {
        setIsLoading(true); 
        setTimeout(() => {
          setIsLoading(false); 
          router.push(lastPath);
        }, 1000); 
      }
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [isMounted, router, lastPath]);

  return (
    <>
      {isLoading ? <Preloader /> : children}
    </>
  );
};

export default ClientWrapper;
