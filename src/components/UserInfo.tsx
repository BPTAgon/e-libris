import Button from "@/components/Button";

export default function UserInfo({
  accountTypeLabel,
  editProfileButton,
  statusLabel,
  userData,
}) {
  return (
    <section className="flex flex-col sm:flex-row justify-between gap-4 mb-8 pb-4 border-b border-gray-700">
      <div className="flex items-center">
        <div className="w-16 h-16 dark:bg-gray-900 bg-gray-200 border rounded-full mr-4"></div>
        <div>
          <h1 className="text-3xl font-bold">{userData.userName}</h1>
          <p className="text-green-500 text-sm">
            {statusLabel}: {userData.status}
          </p>
        </div>
      </div>
      <div className="text-center">
        <p className="text-lg">{accountTypeLabel}</p>
        <p className="text-xl font-semibold">{userData.accountType}</p>
      </div>
      <Button label={editProfileButton} variant="tertiary" />
    </section>
  );
}
