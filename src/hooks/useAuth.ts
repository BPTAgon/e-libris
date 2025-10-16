"use client";

import { useEffect, useState } from "react";
import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { fetchContent } from "@/services/servicesHandlers";

export interface UserData {
  id: number;
  userName: string;
  status: string;
  accountType: string;
  recommendations?: any[];
  recentlyViewed?: any[];
  downloadHistory?: any[];
  achievements?: {
    weeklyGoal: number;
    booksRead: number;
    totalBooks: number;
  };
}

export default function useAuth() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");

    if (!storedUserId) {
      setShowLoginModal(true);
      setLoading(false);
      return;
    }
    const fetchUserData = async () => {
      try {
        const data: UserData = await fetchContent({
          domainUrl,
          endPoints: endPoints.users + `/${storedUserId}`,
        });
        setUserData(data);
        setIsAuthenticated(true);
      } catch (err) {
        console.error("Error fetching user data:", err);
        setIsAuthenticated(false);
        setShowLoginModal(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleLogin = (userId: number) => {
    localStorage.setItem("userId", userId.toString());
    setShowLoginModal(false);
    window.location.reload();
  };

  return { userData, isAuthenticated, loading, showLoginModal, handleLogin };
}
