"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

interface Props {
  title: string;
  video: string;
  poster: string;
  onClose: () => void;
}

/** Mounted only while open, so closing it also stops the video. */
export default function VideoDialog({
  title,
  video,
  poster,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} demo video`}
      onClose={onClose}
      onClick={(event) => {
        // The content fills the dialog, so this only matches the backdrop.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="
        m-auto
        w-[min(94vw,1200px,142vh)]
        max-w-none
        overflow-hidden
        rounded-xl
        border border-zinc-800
        bg-zinc-950
        text-white
        transition-all
        duration-300
        backdrop:bg-black/80
        starting:open:scale-75
        starting:open:opacity-0
      "
    >
      <div>
        <div className="flex items-center justify-between px-5 py-3">
          <h3 className="font-mono text-lg font-bold">{title}</h3>

          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialogRef.current?.close()}
            className="text-zinc-400 transition hover:text-white"
          >
            <FiX size={22} />
          </button>
        </div>

        <video
          src={video}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full bg-black"
        />
      </div>
    </dialog>
  );
}
