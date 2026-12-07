import { ListItemData, TopLevelRoute } from "@/types/types";
import StyledButton from "@/components/ui/custom/StyledButton/StyledButton";

interface ItemSummaryProps {
  itemData: ListItemData;
  rootRoute: TopLevelRoute;
}

export default function ItemSummary({ itemData, rootRoute }: ItemSummaryProps) {
  const { title, summary, slug, category } = itemData;
  const { categorySlug } = category;

  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-[17px] font-medium lg:text-[22px]">{title}</h3>
      <p className="text-justify text-[15px]">{summary}</p>
      <StyledButton
        href={`/${rootRoute}/${categorySlug.current}/${slug?.current}`}
        aria-label={`Więcej: ${title}`}
      >
        Więcej
      </StyledButton>
    </div>
  );
}
