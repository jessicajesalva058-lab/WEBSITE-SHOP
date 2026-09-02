import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
      <h2 className="text-4xl font-bold text-[#ee4d2d]">404</h2>
      <p className="text-xl font-semibold mt-2">Page Not Found</p>
      <p className="text-gray-500 mt-1">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 bg-[#ee4d2d] text-white px-6 py-2 rounded-xs font-medium hover:bg-[#d73d1d] transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
