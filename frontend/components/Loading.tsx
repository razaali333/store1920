export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        <div className="mt-4 text-center text-dark-600 font-medium">Loading...</div>
      </div>
    </div>
  );
}
