type LoadingSize = "sm" | "md" | "lg";

interface CFLoadingProps {
  size?: LoadingSize;
  fullScreen?: boolean;
}

const sizeClass: Record<LoadingSize, string> = {
  sm: "w-5 h-5 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-4",
};

export function CFLoading({ size = "md", fullScreen = false }: CFLoadingProps) {
  const spinner = (
    <span className={`block border-blue-600 border-t-transparent rounded-full animate-spin ${sizeClass[size]}`} />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/70 z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center p-4">{spinner}</div>;
}
