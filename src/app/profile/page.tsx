"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, getUserId, clearSession } from "@/lib/session";

import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { fetchContent } from "@/services/servicesHandlers";

import { usePages } from "@/context/PagesContext";
import Button from "@/components/Button";
import UserInfo from "@/components/UserInfo";

export default function DashboardPage() {
  const {
    profile: {
      statusLabel,
      downloadTable,
      seeMoreButton,
      booksReadLabel,
      weeklyGoalLabel,
      accountTypeLabel,
      editProfileButton,
      fullHistoryButton,
      achievementsTitle,
      seeAllItemsButton,
      recentlyViewedTitle,
      downloadHistoryTitle,
      recommendationsTitle,
    },
  } = usePages();
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    const userId = getUserId();

    if (!session || !userId) {
      // No session — redirect to login
      router.replace("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const mockUserData = await fetchContent({
          domainUrl,
          endPoints: endPoints.users + `/${userId}`,
        });
        // Simulate network delay
        setUserData(mockUserData);
      } catch (err) {
        console.error("Error fetching user:", err);
        clearSession();
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  if (!userData) return null;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* User Info Header */}
        <UserInfo
          userData={userData}
          statusLabel={statusLabel}
          accountTypeLabel={accountTypeLabel}
          editProfileButton={editProfileButton}
        />

        {/* Recommendations */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">{recommendationsTitle}</h2>
            <Button label={seeMoreButton} variant="tertiary" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {userData?.recommendations?.map((book: any) => (
              <div
                key={book.id}
                className="h-48 dark:bg-gray-900 border dark:border-none rounded-lg shadow-md flex flex-col items-center justify-center p-6"
              >
                <p className="font-medium">{book.title}</p>
                <p className="text-sm text-gray-500">{book.author}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">{recentlyViewedTitle}</h2>
            <Button label={seeAllItemsButton} variant="tertiary" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {userData?.recentlyViewed?.map((item: any) => (
              <div
                key={item.id}
                className="h-48 dark:bg-gray-900 border dark:border-none rounded-lg shadow-md flex items-center justify-center p-6"
              >
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Download History */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">{downloadHistoryTitle}</h2>
            <Button label={fullHistoryButton} variant="tertiary" />
          </div>
          <div className="dark:bg-gray-900 border dark:border-none rounded-lg shadow-md p-4">
            <div className="grid grid-cols-3 gap-4 font-bold dark:text-gray-400 text-gray-600 mb-2 border-b border-gray-700 pb-2">
              <div>{downloadTable.title}</div>
              <div>{downloadTable.format}</div>
              <div>{downloadTable.date}</div>
            </div>
            {userData?.downloadHistory?.map((item: any, index: number) => (
              <div
                key={index}
                className="hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer grid grid-cols-3 gap-4 py-2 border-b border-gray-700 last:border-b-0"
              >
                <div className="flex items-center">
                  <div className="w-6 h-6 dark:bg-gray-700 bg-gray-300 rounded-sm mr-2"></div>
                  <span>{item.title}</span>
                </div>
                <div>{item.format}</div>
                <div>{item.date}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">{achievementsTitle}</h2>
          <div className="dark:bg-gray-900 border dark:border-none rounded-lg shadow-md p-4">
            <p>
              {weeklyGoalLabel}: {userData.achievements.weeklyGoal}
            </p>
            <p className="text-lg font-medium">
              {userData.achievements.booksRead}/
              {userData.achievements.totalBooks} {booksReadLabel}
            </p>
            <div className="w-full dark:bg-gray-700 bg-gray-300 rounded-full h-2.5 mt-2">
              <div
                className="bg-blue-600 h-2.5 rounded-full"
                style={{
                  width: `${
                    (userData.achievements.booksRead /
                      userData.achievements.totalBooks) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        </section>
      </div>
      <button
        onClick={() => {
          clearSession();
          router.push("/login");
        }}
        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
