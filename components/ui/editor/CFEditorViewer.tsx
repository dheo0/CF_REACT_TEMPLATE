import dynamic from "next/dynamic";

// SSR에서 브라우저 API 접근 방지
const CFEditorViewerInner = dynamic(
  () => import("./CFEditorViewerInner").then((m) => ({ default: m.CFEditorViewerInner })),
  {
    ssr: false,
    loading: () => <div className="w-full h-24 bg-gray-50 animate-pulse rounded-lg" />,
  }
);

interface CFEditorViewerProps {
  value: string;
}

export function CFEditorViewer({ value }: CFEditorViewerProps) {
  return <CFEditorViewerInner value={value} />;
}
