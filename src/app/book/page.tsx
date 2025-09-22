import BookInfo from "@/components/BookInfo";
import BookDescription from "@/components/BookDescription";

export default function BookPage() {
  return (
    <div className="min-h-screen bg-gray-800 text-white flex flex-col md:flex-row">
      <div className="md:w-1/2 p-6 flex justify-center items-start">
        <BookInfo />
      </div>

      <div className="md:w-1/2 p-6">
        <BookDescription />
      </div>
    </div>
  );
}
