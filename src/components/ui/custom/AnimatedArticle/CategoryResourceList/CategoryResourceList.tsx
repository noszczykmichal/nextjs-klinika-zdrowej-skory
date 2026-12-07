import { ListItemData, ResourceType } from "@/types/types";
import ResourceCard from "@/components/ui/custom/AnimatedArticle/CategoryResourceList/ResourceCard/ResourceCard";

interface CategoryResourceListProps {
  resources: ListItemData[];
  resourceType: ResourceType;
}

export default function CategoryResourceList({
  resources,
  resourceType,
}: CategoryResourceListProps) {
  const header =
    resourceType === "treatment"
      ? "Polecane zabiegi:"
      : "Szkolenia z tej kategorii:";

  return (
    <section>
      <h3 className="border-golden-100 mb-10 w-fit border-b pb-3 text-[24px] font-medium">
        {header}
      </h3>
      <ul className="mb-7.5 flex flex-col gap-5">
        {resources.map((resource) => (
          <ResourceCard
            cardData={resource}
            key={resource._id}
            resourceType={resourceType}
          />
        ))}
      </ul>
    </section>
  );
}
