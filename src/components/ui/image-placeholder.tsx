import { ImageIcon } from "lucide-react";

type Props = { title: string; size: string; ratio: string; location: string; filename: string; alt: string };
export function ImagePlaceholder({ title, size, ratio, location, filename, alt }: Props) {
  return <div className="flex min-h-64 flex-col justify-center rounded-2xl border border-dashed border-blue-300 bg-blue-50 p-6 text-sm text-slate-700"><ImageIcon className="size-8 text-blue-700" aria-hidden="true" /><p className="mt-4 font-bold text-blue-900">IMAGE REQUIRED: {title}</p><dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1"><dt className="font-semibold">Recommended size</dt><dd>{size}</dd><dt className="font-semibold">Aspect ratio</dt><dd>{ratio}</dd><dt className="font-semibold">Upload location</dt><dd><code>{location}</code></dd><dt className="font-semibold">Filename</dt><dd><code>{filename}</code></dd><dt className="font-semibold">Alt text</dt><dd>{alt}</dd></dl></div>;
}
