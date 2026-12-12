import { Metadata } from "next";

import {
  ResourceType,
  ResourceCategoryType,
  TopLevelRoute,
} from "@/types/types";
import {
  getResourcePageData,
  getCategoryResources,
  getSinglePostData,
} from "@/utils/sanityPageData";

const SITE_TITLE = "Olga Noszczyk – Kosmetologia Estetyczna i Regeneracyjna";
const SITE_SOCIAL_DESCRIPTION =
  "Gabinet kosmetologii estetycznej i regeneracyjnej w Warszawie – miejsce tworzone z pasją i sercem.";
const SOCIAL_CARD_URL = "/social-card.jpg";

/**
 * Site-wide Open Graph tags (root layout defaults).
 *
 * Next.js doesn't merge `openGraph` between layout and page: a page that sets
 * `openGraph` replaces the layout's object completely, dropping the image,
 * site name and locale. Spread this into a page's `openGraph` and override
 * only what differs (title, description, url).
 */
const baseOpenGraph = {
  title: SITE_TITLE,
  description: SITE_SOCIAL_DESCRIPTION,
  siteName: "Olga Noszczyk Kosmetologia Estetyczna i Regeneracyjna",
  images: [
    {
      url: SOCIAL_CARD_URL,
      width: 1200,
      height: 630,
      alt: "Olga Noszczyk – Kosmetologia Estetyczna i Regeneracyjna. Kosmetolog w białym fartuchu kosmetycznym, opierająca dłonie na podręcznikach „Skuteczna stymulacja tkankowa”, w tle monstery.",
    },
  ],
  locale: "pl_PL",
  type: "website",
} satisfies Metadata["openGraph"];

/** Site-wide Twitter card tags; same replace-not-merge rule as `baseOpenGraph`. */
const baseTwitter = {
  card: "summary_large_image",
  title: SITE_TITLE,
  description: SITE_SOCIAL_DESCRIPTION,
  images: [SOCIAL_CARD_URL],
} satisfies Metadata["twitter"];

/**
 * Builds a Next.js Metadata object (title, description, OG and Twitter tags)
 * for a single resource page (treatment/training detail page).
 *
 * @param title - Page title, used for <title>, og:title, twitter:title
 * @param description - Meta description, used for og:description, twitter:description
 * @param imageUrl - Absolute image URL for social preview cards
 * @param imageWidth - Image width in pixels (required by og:image:width)
 * @param imageHeight - Image height in pixels (required by og:image:height)
 * @returns A partial Metadata object to return from generateMetadata
 */
function buildSEOMetaData({
  resourceType,
  categorySlug,
  resourceSlug = null,
  title,
  description,
  imageUrl,
  imageWidth,
  imageHeight,
  article,
}: {
  resourceType: ResourceType;
  categorySlug: string;
  resourceSlug?: string | null;
  title: string;
  description: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  /** marks the page as og:type "article" (blog posts) */
  article?: {
    /** ISO date, rendered as article:published_time */
    publishedTime: string;
    /** category name, rendered as article:section */
    section?: string;
  };
}): Pick<
  Metadata,
  "alternates" | "title" | "description" | "openGraph" | "twitter"
> {
  const resourceTypeMap: Record<ResourceType, TopLevelRoute> = {
    treatment: "zabiegi",
    training: "szkolenia",
    post: "blog",
  };

  const mainRoute = resourceTypeMap[resourceType];
  const categoryRoute = `/${mainRoute}/${categorySlug}`;
  const resourceRoute = resourceSlug ? `/${resourceSlug}` : "";
  const canonicalUrl = categoryRoute + resourceRoute;

  return {
    alternates: { canonical: canonicalUrl },
    title,
    description,
    // spread the site-wide defaults (site name, locale, type): a page's
    // openGraph/twitter replaces the layout's instead of merging; the
    // resource's own image overrides the default social card
    openGraph: {
      ...baseOpenGraph,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
        },
      ],
      ...(article && {
        type: "article",
        publishedTime: article.publishedTime,
        section: article.section,
      }),
    },
    twitter: {
      ...baseTwitter,
      title,
      description,
      images: [imageUrl],
    },
  };
}

function createResourceMetadataGenerator(resourceType: ResourceType) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ [key: string]: string }>;
  }): Promise<Metadata> {
    const resolvedParams = await params;
    const slug = resolvedParams[resourceType];
    const categoryType: ResourceCategoryType = `${resourceType}Category`;
    const categorySlug = resolvedParams[categoryType];
    const pageData = await getResourcePageData(resourceType, slug);

    if (!pageData || !pageData.imageData) {
      return {};
    }

    const { imageData, resourceData } = pageData;
    const { title, metaDescription } = resourceData;
    const { src, height, width } = imageData.img;

    return buildSEOMetaData({
      categorySlug,
      resourceType,
      title,
      description: metaDescription,
      imageUrl: src,
      imageWidth: width,
      imageHeight: height,
      resourceSlug: slug,
    });
  };
}

function createCategoryMetadataGenerator(resourceType: ResourceType) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ [key: string]: string }>;
  }): Promise<Metadata> {
    const resolvedParams = await params;
    const categorySlug =
      resourceType === "training"
        ? resolvedParams["trainingCategory"]
        : resolvedParams["treatmentCategory"];
    const pageData = await getCategoryResources(resourceType, categorySlug);

    if (!pageData || !pageData.imageData) {
      return {};
    }

    const { imageData, categoryData } = pageData;
    const { title, summary } = categoryData;
    const { src, height, width } = imageData.img;

    return buildSEOMetaData({
      resourceType,
      categorySlug,
      title,
      description: summary,
      imageUrl: src,
      imageWidth: width,
      imageHeight: height,
    });
  };
}

function createPostMetaData() {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ [key: string]: string }>;
  }): Promise<Metadata> {
    const resolvedParams = await params;
    const postCategorySlug = resolvedParams["postCategory"];
    const postSlug = resolvedParams["post"];

    const fetchedData = await getSinglePostData({ post: postSlug });

    if (!fetchedData || !fetchedData.imageData) {
      return {};
    }

    const { imageData, postData } = fetchedData;
    const { title, summary, publishedAt, category } = postData;
    const { src, height, width } = imageData.img;

    return buildSEOMetaData({
      categorySlug: postCategorySlug,
      resourceType: "post",
      resourceSlug: postSlug,
      title,
      description: summary,
      imageUrl: src,
      imageWidth: width,
      imageHeight: height,
      // posts without a publish date stay og:type "website"
      ...(publishedAt && {
        article: { publishedTime: publishedAt, section: category?.title },
      }),
    });
  };
}

export {
  baseOpenGraph,
  baseTwitter,
  buildSEOMetaData,
  createResourceMetadataGenerator,
  createCategoryMetadataGenerator,
  createPostMetaData,
};
