export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full border-t-blue-600"></div>
      </div>
    </div>
  );
};
