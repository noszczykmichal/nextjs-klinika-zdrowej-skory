import Image from "next/image";

import { BannerData } from "@/types/types";
import pkBannerLeft from "@/assets/pk-banner-left.jpg";

interface BannerWithSummaryProps {
  bannerData: BannerData;
}

export default function BannerWithSummary({
  bannerData,
}: BannerWithSummaryProps) {
  const { title: headerText, summary, imageData, altForMainImage } = bannerData;

  return (
    <div className="mt-5 h-156.25 rounded-(--big-border-radius) sm:mt-0 sm:flex sm:h-[70vh] sm:max-h-125">
      <div className="relative flex h-[40%] items-center justify-center sm:h-full sm:w-[50%]">
        <Image
          className="w-full rounded-tl-(--big-border-radius) rounded-tr-(--big-border-radius) object-cover sm:rounded-tr-none sm:rounded-bl-(--big-border-radius)"
          src={pkBannerLeft}
          alt=""
          fill
          placeholder="blur"
          blurDataURL={pkBannerLeft.blurDataURL}
          priority
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        <div className="xxs:p-5 xxs:gap-5 absolute flex h-full w-full flex-col items-end justify-center p-3 sm:gap-7.5 lg:gap-12.5 lg:py-10">
          <h1 className="heading-post-banner w-[90%] text-right font-extralight">
            {headerText}
          </h1>
          <p className="text-right text-[14px] lg:text-[16px]">{summary}</p>
        </div>
      </div>
      <div className="relative h-[60%] sm:h-full sm:w-[50%]">
        {imageData && (
          <Image
            src={imageData.img.src}
            alt={altForMainImage}
            placeholder={imageData?.base64 ? "blur" : "empty"}
            blurDataURL={imageData.base64}
            fill
            className="rounded-br-(--big-border-radius) rounded-bl-(--big-border-radius) object-cover sm:rounded-tr-(--big-border-radius) sm:rounded-bl-none"
            priority
            sizes="(max-width: 640px) 100vw, (min-width: 641px) min(50vw, 650px)"
            style={{ objectPosition: imageData.objectPosition }}
          />
        )}
      </div>
    </div>
  );
}
