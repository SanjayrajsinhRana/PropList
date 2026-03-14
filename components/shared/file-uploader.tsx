"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FileUploaderProps = {
  label?: string;
  accept?: string;
  multiple?: boolean;
  onFilesSelected?: (files: FileList) => void;
};

export function FileUploader({
  label = "Upload files",
  accept,
  multiple = false,
  onFilesSelected,
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <label
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center",
        isDragging && "border-primary bg-primary/5",
      )}
      onDragEnter={() => setIsDragging(true)}
      onDragLeave={() => setIsDragging(false)}
    >
      <Upload className="mb-2 h-5 w-5 text-muted-foreground" />
      <span className="text-sm font-medium">{label}</span>
      <span className="mt-1 text-xs text-muted-foreground">Drag and drop or click to browse</span>
      <input
        type="file"
        className="sr-only"
        accept={accept}
        multiple={multiple}
        onChange={(event) => {
          const files = event.target.files;
          if (files && onFilesSelected) {
            onFilesSelected(files);
          }
          setIsDragging(false);
        }}
      />
    </label>
  );
}
