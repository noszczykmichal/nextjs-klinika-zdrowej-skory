import Image from "next/image";
import { RevealWrapper } from "next-reveal";

import { getObjectPosition, urlFor } from "@/utils/clientSideUtils";
import { ListItemData, ResourceType } from "@/types/types";
import StyledButton from "@/components/ui/custom/StyledButton/StyledButton";

interface ResourceCardProps {
  cardData: ListItemData;
  resourceType: ResourceType;
}

export default function ResourceCard({
  cardData,
  resourceType,
}: ResourceCardProps) {
  const { altForMainImage, mainImage, title, summary, category, slug } =
    cardData;
  const { categorySlug } = category;
  const imageUrl = urlFor(mainImage)!.fit("max").url() || "";
  const mainRoute = resourceType === "treatment" ? "zabiegi" : "szkolenia";

  return (
    <RevealWrapper
      origin="bottom"
      distance="20px"
      duration={500}
      delay={200}
      viewFactor={0.25}
      easing="cubic-bezier(0.645, 0.045, 0.355, 1)"
    >
      <li className="rounded-tl-(--medium-border-radius) rounded-br-(--medium-border-radius) border border-(--gray-75) p-6.25 shadow-(--navigation-box-shadow)">
        <div className="flex flex-col gap-6.25 sm:flex-row md:flex-col lg:flex-row">
          <div className="xxs:h-75 relative aspect-square h-50 overflow-hidden rounded-tl-(--medium-border-radius) sm:h-50 md:h-62.5 lg:h-50">
            <Image
              src={imageUrl}
              alt={altForMainImage}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 30vw, (max-width: 1024px) 50vw, (min-width: 1025px) min(15vw, 200px)"
              style={{ objectPosition: getObjectPosition(mainImage) }}
            />
          </div>
          <div className="flex flex-col justify-between gap-2.5 sm:w-[70%] md:w-full lg:w-[70%]">
            <h5 className="text-[19px] text-(--magenta-100) uppercase">
              {title}
            </h5>
            <p className="text-justify text-[14px]">{summary}</p>
            <StyledButton
              href={`/${mainRoute}/${categorySlug.current}/${slug?.current}`}
              aria-label={`Więcej: ${title}`}
            >
              Więcej
            </StyledButton>
          </div>
        </div>
      </li>
    </RevealWrapper>
  );
}
