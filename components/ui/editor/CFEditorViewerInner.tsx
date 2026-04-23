"use client";

import { Viewer } from "@toast-ui/react-editor";
import "@toast-ui/editor/dist/toastui-editor.css";

interface CFEditorViewerInnerProps {
  value: string;
}

export function CFEditorViewerInner({ value }: CFEditorViewerInnerProps) {
  return <Viewer initialValue={value} />;
}
