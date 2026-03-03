import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[90vh] flex items-center justify-center px-6 py-26 bg-background-3">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-heading-2 text-secondary">Page not found</h1>
        <p className="text-secondary/70">
          The page you’re looking for doesn’t exist or was moved.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 hover:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase h-12 px-6"
          >
            <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
              Back to home
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
