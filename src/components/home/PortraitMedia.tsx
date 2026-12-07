"use client";

import Image from "next/image";
import { content } from "@/content";
import { useSaveData } from "@/lib/client/useMedia";

type Props = { priority?: boolean; sizes: string };

/**
 * Portrait photo, or a muted looping video when `doctor.portraitVideo` is set.
 * The poster is always the photo; reduced motion and Save-Data keep the poster only.
 */
export function PortraitMedia({ priority, sizes }: Props) {
  const { portrait, portraitVideo } = content.doctor;
  const saveData = useSaveData();
  const photo = (
    <Image
      src={portraitVideo?.poster ?? portrait.src}
      alt={portrait.alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover object-[50%_20%] ${portraitVideo && !saveData ? "motion-reduce:block" : ""}`}
    />
  );
  if (!portraitVideo || saveData) return photo;
  return (
    <>
      <video
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%] motion-reduce:hidden"
        src={portraitVideo.src}
        poster={portraitVideo.poster}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        aria-label={portrait.alt}
      />
      <div className="hidden motion-reduce:block">{photo}</div>
    </>
  );
}
