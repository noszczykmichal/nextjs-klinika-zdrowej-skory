import { Metadata } from "next";
import { redirect } from "next/navigation";

import LayoutWrapper from "@/components/Layout/LayoutWrapper/LayoutWrapper";
import MainBanner from "@/components/HomePage/MainBanner/MainBanner";
import ItemsList from "@/components/ui/custom/ItemsList/ItemsList";
import PostsPagination from "@/components/ui/custom/PostsPagination/PostsPagination";
import blogPhoto from "@/assets/blog.jpg";
import { getPaginatedPosts } from "@/utils/sanityPageData";
import { baseOpenGraph, baseTwitter } from "@/utils/metadata";
import {
  getPageHref,
  getPageParam,
  PageSearchParams,
  parsePageParam,
  resolvePage,
} from "@/utils/pagination";

const BLOG_PATH = "/blog";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: PageSearchParams;
}): Promise<Metadata> {
  const page = parsePageParam(await getPageParam(searchParams));
  const pageUrl = getPageHref(BLOG_PATH, page);
  const title =
    page === 1
      ? "Blog o kosmetologii estetycznej i regeneracyjnej | Olga Noszczyk"
      : `Blog o kosmetologii estetycznej i regeneracyjnej – strona ${page} | Olga Noszczyk`;
  const description =
    "Porady i nowości z gabinetu Olgi Noszczyk: pielęgnacja skóry, zabiegi na twarz, nowe technologie w kosmetologii estetycznej i regeneracyjnej.";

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

export default async function BlogPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  const pageParam = await getPageParam(searchParams);

  const { items, totalPages } = await getPaginatedPosts(
    parsePageParam(pageParam),
  );

  const { page, redirectTo } = resolvePage({
    basePath: BLOG_PATH,
    pageParam,
    totalPages,
  });

  if (redirectTo) {
    redirect(redirectTo);
  }

  const routesData = [
    {
      routeName: "Blog",
    },
  ];

  return (
    <LayoutWrapper breadcrumbData={routesData}>
      <MainBanner
        headerText="Blog"
        customImage={blogPhoto}
        customAlt="Olga Noszczyk w białym fartuchu medycznym przegląda atlas anatomii klinicznej twarzy z ilustracją struktur anatomicznych, w tle widoczne podręczniki medyczne na regale."
      />
      <ItemsList listItemsData={items} />
      <PostsPagination
        currentPage={page}
        totalPages={totalPages}
        basePath={BLOG_PATH}
      />
    </LayoutWrapper>
  );
}
