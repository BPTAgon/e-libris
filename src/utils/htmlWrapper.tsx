import { ReactNode } from "react";

const HtmlWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  );
};

export default HtmlWrapper;
