import { Metadata } from "next";
import { client } from "@/sanity/client";
import { notFound, redirect } from "next/navigation";

import LayoutWrapper from "@/components/Layout/LayoutWrapper/LayoutWrapper";
import MainBanner from "@/components/HomePage/MainBanner/MainBanner";
import ItemsList from "@/components/ui/custom/ItemsList/ItemsList";
import PostsPagination from "@/components/ui/custom/PostsPagination/PostsPagination";
import { getPaginatedPosts } from "@/utils/sanityPageData";
import {
  getPageHref,
  getPageParam,
  PageSearchParams,
  parsePageParam,
  resolvePage,
} from "@/utils/pagination";

type CategoryPageProps = {
  params: Promise<{ postCategory: string }>;
  searchParams: PageSearchParams;
};

export async function generateStaticParams() {
  return client.fetch<{ postCategory: string }[]>(`
    *[_type == "postCategory" && defined(categorySlug.current)]{
      "postCategory": categorySlug.current
    }
  `);
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const { postCategory } = await params;
  const page = parsePageParam(await getPageParam(searchParams));

  // same arguments as in the page component, so React cache() dedupes it
  const { items } = await getPaginatedPosts(page, postCategory);
  const categoryTitle = items[0]?.category.title;

  return {
    title: {
      absolute:
        page === 1
          ? `${categoryTitle} - blog o kosmetologii | Olga Noszczyk`
          : `${categoryTitle} - blog o kosmetologii – strona ${page} | Olga Noszczyk`,
    },
    alternates: {
      canonical: getPageHref(`/blog/${postCategory}`, page),
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { postCategory } = await params;
  const pageParam = await getPageParam(searchParams);
  const basePath = `/blog/${postCategory}`;

  const { items, totalPages } = await getPaginatedPosts(
    parsePageParam(pageParam),
    postCategory,
  );

  // unknown category or a category without posts
  if (totalPages === 0) {
    notFound();
  }

  const { page, redirectTo } = resolvePage({
    basePath,
    pageParam,
    totalPages,
  });

  if (redirectTo) {
    redirect(redirectTo);
  }

  const { title: categoryTitle } = items[0].category;

  const routesData = [
    {
      routeName: "Blog",
      url: "/blog",
    },
    { routeName: `${categoryTitle}` },
  ];

  return (
    <LayoutWrapper breadcrumbData={routesData}>
      <MainBanner headerText={`Kategoria: ${categoryTitle}`} />
      <ItemsList listItemsData={items} />
      <PostsPagination
        currentPage={page}
        totalPages={totalPages}
        basePath={basePath}
      />
    </LayoutWrapper>
  );
}
