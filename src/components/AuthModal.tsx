"use client";
import Button from "@/components/Button";

interface AuthModalProps {
  handleLogin: (userId: number) => void;
}

export default function AuthModal({ handleLogin }: AuthModalProps) {
  return (
    <div className="fixed inset-0 dark:bg-gray-900 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-96 text-center border dark:border-none">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
          Authentication Required
        </h2>
        <p className="mb-6 text-gray-600 dark:text-gray-400">
          Please select a student profile to log in.
        </p>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5, 6].map((id) => (
            <Button
              key={id}
              label={`Login as Student #${id}`}
              onClick={() => handleLogin(id)}
              variant="secondary"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
