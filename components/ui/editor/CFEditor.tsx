import dynamic from "next/dynamic";
import type { CFEditorInnerProps } from "./CFEditorInner";

// SSR에서 브라우저 API 접근 방지
const CFEditorInner = dynamic(
  () => import("./CFEditorInner").then((m) => ({ default: m.CFEditorInner })),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full border border-gray-200 rounded-lg bg-gray-50 animate-pulse"
        style={{ height: "400px" }}
      />
    ),
  }
);

export type { CFEditorInnerProps as CFEditorProps };

export function CFEditor(props: CFEditorInnerProps) {
  return <CFEditorInner {...props} />;
}
