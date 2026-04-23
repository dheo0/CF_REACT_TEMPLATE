"use client";

import { useEffect, useRef } from "react";
import { Editor } from "@toast-ui/react-editor";
import type { Editor as EditorComponent } from "@toast-ui/react-editor";
import "@toast-ui/editor/dist/toastui-editor.css";

export interface CFEditorInnerProps {
  value?: string;
  height?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export function CFEditorInner({
  value = "",
  height = "400px",
  placeholder = "내용을 입력하세요...",
  onChange,
}: CFEditorInnerProps) {
  const editorRef = useRef<EditorComponent | null>(null);

  // value prop이 외부에서 변경될 때 에디터에 반영
  useEffect(() => {
    const instance = editorRef.current?.getInstance();
    if (instance && value !== instance.getMarkdown()) {
      instance.setMarkdown(value);
    }
  }, [value]);

  return (
    <Editor
      ref={editorRef as React.RefObject<EditorComponent>}
      initialValue={value}
      initialEditType="markdown"
      placeholder={placeholder}
      height={height}
      previewStyle="vertical"
      onChange={() => {
        const markdown = editorRef.current?.getInstance().getMarkdown() ?? "";
        onChange?.(markdown);
      }}
      toolbarItems={[
        ["heading", "bold", "italic", "strike"],
        ["hr", "quote"],
        ["ul", "ol", "task"],
        ["table", "link"],
        ["code", "codeblock"],
      ]}
    />
  );
}
