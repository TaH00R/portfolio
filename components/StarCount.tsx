import { FaStar } from "react-icons/fa";

export default function StarCount({ count }: { count?: number }) {
  if (count === undefined) return null;

  return (
    <span className="flex items-center gap-1 text-zinc-500">
      <FaStar size={12} aria-hidden="true" />
      {count}
      <span className="sr-only">stars</span>
    </span>
  );
}
