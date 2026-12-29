import { Metadata } from "next";
import { client } from "@/sanity/client";
import { notFound, redirect } from "next/navigation";

import LayoutWrapper from "@/components/Layout/LayoutWrapper/LayoutWrapper";
import MainBanner from "@/components/HomePage/MainBanner/MainBanner";
import ItemsList from "@/components/ui/custom/ItemsList/ItemsList";
import PostsPagination from "@/components/ui/custom/PostsPagination/PostsPagination";
import { getPaginatedPosts } from "@/utils/sanityPageData";
import { baseOpenGraph, baseTwitter } from "@/utils/metadata";
import {
  getPageHref,
  getPageParam,
  PageSearchParams,
  parsePageParam,
  resolvePage,
} from "@/utils/pagination";
import blogPhoto from "@/assets/blog.jpg";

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

  // no posts only happens for requests that end in a redirect or a 404,
  // but keep the tags readable instead of printing "undefined"
  const topic = categoryTitle
    ? `${categoryTitle} – blog o kosmetologii`
    : "Blog o kosmetologii";
  const title =
    page === 1
      ? `${topic} | Olga Noszczyk`
      : `${topic} – strona ${page} | Olga Noszczyk`;
  const description = `${categoryTitle ? `${categoryTitle} – artykuły` : "Artykuły"} z bloga Olgi Noszczyk o kosmetologii estetycznej i regeneracyjnej: porady, opisy zabiegów i nowości z gabinetu w Warszawie.`;
  const pageUrl = getPageHref(`/blog/${postCategory}`, page);

  return {
    alternates: {
      canonical: pageUrl,
    },
    title: { absolute: title },
    description,
    // spread the site-wide defaults: a page's openGraph/twitter replaces the
    // layout's instead of merging, which would drop the image and site name
    openGraph: { ...baseOpenGraph, title, description, url: pageUrl },
    twitter: { ...baseTwitter, title, description },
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
      <MainBanner
        headerText={`Kategoria: ${categoryTitle}`}
        customImage={blogPhoto}
        customAlt="Olga Noszczyk, kosmetolog, w białej marynarce ze złotymi guzikami, z dłonią przy policzku, na brązowym tle."
      />
      <ItemsList listItemsData={items} />
      <PostsPagination
        currentPage={page}
        totalPages={totalPages}
        basePath={basePath}
      />
    </LayoutWrapper>
  );
}
