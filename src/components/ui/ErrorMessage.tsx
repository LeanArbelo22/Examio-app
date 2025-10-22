export const ErrorMessage = ({ message }: { message: string }) => (
  <p className="flex items-center gap-2 bg-red-50 text-red-800 border border-red-300 rounded-lg p-3 shadow-sm">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 text-red-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 9v2m0 4h.01M21 12A9 9 0 1112 3a9 9 0 019 9z"
      />
    </svg>
    <span>{message}</span>
  </p>
);
