"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveSession } from "@/lib/session";

import { domainUrl } from "@/lib/constants";
import { endPoints } from "@/services/servicesURLs";
import { fetchContent } from "@/services/servicesHandlers";
import { usePages } from "@/context/PagesContext";
import { User } from "@/types";

export default function LoginPage() {
  const router = useRouter();

  // Form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load translated content from context
  const {
    loginPage: {
      title,
      form: {
        usernameLabel,
        passwordLabel,
        submitButton,
        generalError,
        loadingButton,
        invalidCredentials,
        passwordPlaceholder,
        usernamePlaceholder,
      },
    },
  } = usePages();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await fetchContent<User[]>({
        domainUrl,
        endPoints: endPoints.usersList,
      });
      console.log("users list", data);

      const matchedUser = data.find(
        (user) => user.name === username && user.password === password,
      );

      if (matchedUser) {
        saveSession(matchedUser.session, matchedUser.id);
        router.push("/profile");
      } else {
        setError(invalidCredentials);
      }
    } catch (err) {
      console.error(err);
      setError(generalError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-sm p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          {title}
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Username field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {usernameLabel}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={usernamePlaceholder}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {passwordLabel}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={passwordPlaceholder}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Error message */}
          {error && (
            <p className="text-red-600 dark:text-red-500 text-sm text-center mt-2">
              {error}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md disabled:opacity-50 transition-colors duration-200"
          >
            {loading ? loadingButton : submitButton}
          </button>
        </form>
      </div>
    </div>
  );
}
