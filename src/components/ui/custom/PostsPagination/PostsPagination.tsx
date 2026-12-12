import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import { getPageHref } from "@/utils/pagination";

type PageItem = number | "ellipsis";

interface PostsPaginationProps {
  currentPage: number;
  totalPages: number;
  /** path of the first page, e.g. "/blog" or "/blog/pielegnacja" */
  basePath: string;
  className?: string;
}

/**
 * builds the visible page list: always the first and last page plus
 * the current page with its neighbours; a gap of exactly one page is
 * filled with that page instead of an ellipsis
 */
export function getPageItems(
  currentPage: number,
  totalPages: number,
): PageItem[] {
  const visiblePages = [
    ...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages]),
  ]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];

  visiblePages.forEach((page, index) => {
    const previousPage = visiblePages[index - 1];

    if (previousPage !== undefined) {
      if (page - previousPage === 2) {
        items.push(previousPage + 1);
      } else if (page - previousPage > 2) {
        items.push("ellipsis");
      }
    }

    items.push(page);
  });

  return items;
}

export default function PostsPagination({
  currentPage,
  totalPages,
  basePath,
  className,
}: PostsPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <Pagination className={cn("mt-8", className)}>
      <PaginationContent>
        {currentPage > 1 && (
          <PaginationItem>
            <PaginationPrevious href={getPageHref(basePath, currentPage - 1)} />
          </PaginationItem>
        )}

        {pageItems.map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-after-${pageItems[index - 1]}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink
                href={getPageHref(basePath, item)}
                isActive={item === currentPage}
                aria-label={`Strona ${item}`}
              >
                {item}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        {currentPage < totalPages && (
          <PaginationItem>
            <PaginationNext href={getPageHref(basePath, currentPage + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
