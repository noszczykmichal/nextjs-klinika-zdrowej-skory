import { client } from "@/sanity/client";
import { cache } from "react";

import type {
  ListItemData,
  ResourceCategory,
  ResourceType,
  NavigationDataInterface,
  BasicEntityReference,
  ResourceDetails,
  PostDetails,
  PrivacyPolicyDetails,
  BannerImageData,
  ImageMeta,
  AboutMeDetails,
} from "@/types/types";
import { getObjectPosition, urlFor } from "@/utils/clientSideUtils";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

/** builds banner image data from Sanity metadata, without downloading the image */
const buildImageData = (
  mainImage: SanityImageSource,
  meta: ImageMeta,
): BannerImageData => {
  // urlFor applies the crop set in Sanity, but `dimensions` describe the original
  const crop =
    typeof mainImage === "object" && "crop" in mainImage
      ? mainImage.crop
      : undefined;
  const { left = 0, right = 0, top = 0, bottom = 0 } = crop ?? {};
  const { width, height } = meta.dimensions;

  return {
    img: {
      src: urlFor(mainImage)!.fit("max").url(),
      width: Math.round(width * (1 - left - right)),
      height: Math.round(height * (1 - top - bottom)),
    },
    base64: meta.lqip ?? "",
    objectPosition: getObjectPosition(mainImage),
  };
};

const options = { next: { revalidate: 30 } };

async function getCategoryPageData(
  resourceType: ResourceType,
  categorySlug: string,
) {
  const CATEGORY_RESOURCES_QUERY = `*[_type=='${resourceType}' && ${resourceType}Category->categorySlug.current==$categorySlug]{_id, altForMainImage, mainImage, title, summary, "slug": ${resourceType}Slug, "category": ${resourceType}Category->{title, categorySlug} }`;

  const fetchedResources = await getCategoryResources(
    resourceType,
    categorySlug,
  );

  if (!fetchedResources) {
    return null;
  }

  const { categoryData, imageData } = fetchedResources;

  const categoryResources = await client.fetch<ListItemData[]>(
    CATEGORY_RESOURCES_QUERY,
    { categorySlug },
    options,
  );

  return { categoryData, categoryResources, imageData };
}

const getCategoryResources = cache(
  async (resourceType: ResourceType, categorySlug: string) => {
    const categoryType = `${resourceType}Category`;
    const CATEGORY_QUERY = `*[_type == "${categoryType}" && categorySlug.current == $categorySlug][0]{
  _id,
  altForMainImage,
  description,
  categorySlug,
  mainImage,
  "mainImageMeta": mainImage.asset->metadata { dimensions, lqip },
  title,
  summary
}`;

    const categoryData = await client.fetch<ResourceCategory>(
      CATEGORY_QUERY,
      { categorySlug },
      options,
    );

    if (!categoryData) {
      return null;
    }

    const imageData = buildImageData(
      categoryData.mainImage,
      categoryData.mainImageMeta,
    );

    return { categoryData, imageData };
  },
);

/** function for fetching data required by individual resource page either treatment or training specific */
const getResourcePageData = cache(
  async (resourceType: ResourceType, resourceSlug: string) => {
    const RESOURCE_QUERY = `*[_type == "${resourceType}" && ${resourceType}Slug.current == $resourceSlug][0]{
  mainImage,
  "mainImageMeta": mainImage.asset->metadata { dimensions, lqip },
  title,
  metaDescription,
  summary,
  altForMainImage,
  "category": ${resourceType}Category->{title, categorySlug},
  description[]{
    ...,
    _type == "image" => {
      ...,
      alt,
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height,
            aspectRatio
          }
        }
      }
    }
  }
}`;

    const resourceData = await client.fetch<ResourceDetails>(
      RESOURCE_QUERY,
      { resourceSlug },
      options,
    );

    if (!resourceData) {
      return null;
    }

    const imageData = buildImageData(
      resourceData.mainImage,
      resourceData.mainImageMeta,
    );

    return {
      resourceData,
      imageData,
    };
  },
);

const RESOURCE_TYPES: ResourceType[] = ["treatment", "training"];
/** fetches the data used for building main navigation */
async function getNavData(): Promise<NavigationDataInterface> {
  const entries = await Promise.all(
    RESOURCE_TYPES.map(async (resource) => {
      const NAV_CATEGORY_QUERY = `*[_type=='${resource}Category'] | order(order asc) {_id, title, "slug":categorySlug}`;

      const queryResult = await client.fetch<Partial<ListItemData>[]>(
        NAV_CATEGORY_QUERY,
        {},
        options,
      );

      return [resource, queryResult] as const;
    }),
  );

  return Object.fromEntries(entries) as Record<
    ResourceType,
    Partial<ListItemData>[]
  >;
}

/** fetches data used for building aside navigation*/
async function getCategoriesNavData(resourceType: ResourceType) {
  const CATEGORIES_QUERY = `*[_type == "${resourceType}Category"]{categorySlug, title, _id}`;

  const resourceCategories = await client.fetch<ResourceCategory[]>(
    CATEGORIES_QUERY,
    {},
    options,
  );

  return resourceCategories;
}

async function getAllResources(resourceType: ResourceType) {
  const ALL_RESOURCES_QUERY = `*[_type == "${resourceType}"]{_id, altForMainImage, "category": ${resourceType}Category->{title, categorySlug}, mainImage, "slug": ${resourceType}Slug, summary, title}`;

  const allResources = await client.fetch<ListItemData[]>(
    ALL_RESOURCES_QUERY,
    {},
    options,
  );

  return allResources;
}

async function getAllTrainings() {
  const ALL_TRAININGS_QUERY = `*[_type=="training" ]{_id, title}`;

  try {
    const allTrainingsNames = await client.fetch<BasicEntityReference[]>(
      ALL_TRAININGS_QUERY,
      {},
      options,
    );

    if (!allTrainingsNames) {
      return [];
    }

    return allTrainingsNames;
  } catch (error) {
    console.warn(`Error fetching items. Error: ${error}`);
  }
}

const getSinglePostData = cache(async ({ post }: { post: string }) => {
  const POST_QUERY = `*[_type == "post" && postSlug.current == $post]{
  altForMainImage,
  publishedAt,
  mainImage,
  "mainImageMeta": mainImage.asset->metadata { dimensions, lqip },
  title,
  summary,
  postContent[]{
    ...,
    _type == "blockContentImage" => {
      ...,
      asset->{ _id, url, metadata { dimensions, lqip } }
    },
    _type == "gallery" => {
      ...,
      images[]{
        ...,
        asset->{ _id, url, metadata { dimensions, lqip } }
      }
    }
  },
  "category": postCategory->{title, categorySlug},
  treatment->{treatmentSlug, treatmentCategory->{categorySlug}},
  treatmentCategory->{categorySlug}
}[0]`;

  const postData = await client.fetch<PostDetails>(
    POST_QUERY,
    { post },
    options,
  );

  if (!postData) {
    return null;
  }

  const imageData = buildImageData(postData.mainImage, postData.mainImageMeta);

  return { postData, imageData };
});

const DEFAULT_POSTS_PER_PAGE = 10;
const postsPerPageFromEnv = Number(process.env.POSTS_PER_PAGE);

/**
 * posts on one /blog list page; the POSTS_PER_PAGE env var (server-side,
 * read at runtime) lowers it for e2e tests so there are several pages to
 * click through; anything that isn't a positive integer falls back to 10
 */
const POSTS_PER_PAGE =
  Number.isInteger(postsPerPageFromEnv) && postsPerPageFromEnv >= 1
    ? postsPerPageFromEnv
    : DEFAULT_POSTS_PER_PAGE;

/**
 * fetches one page of posts (newest first) for /blog and /blog/[postCategory];
 * args are primitives so React `cache()` can dedupe calls between
 * generateMetadata and the page component
 */
const getPaginatedPosts = cache(
  async (
    page: number,
    categorySlug?: string,
  ): Promise<{
    items: ListItemData[];
    total: number;
    totalPages: number;
  }> => {
    const start = (page - 1) * POSTS_PER_PAGE;
    const end = start + POSTS_PER_PAGE;

    const POSTS_FILTER = `_type == "post"
  && defined(postSlug.current)
  && (!defined($categorySlug) || postCategory->categorySlug.current == $categorySlug)`;

    // `_id desc` is a tie-breaker so posts with equal publishedAt keep
    // a stable position across pages
    const PAGINATED_POSTS_QUERY = `{
  "items": *[${POSTS_FILTER}]|order(publishedAt desc, _id desc)[$start...$end]{_id, altForMainImage, title, "slug": postSlug, mainImage, summary, "category": postCategory->{title, categorySlug}},
  "total": count(*[${POSTS_FILTER}])
}`;

    const { items, total } = await client.fetch<{
      items: ListItemData[];
      total: number;
    }>(
      PAGINATED_POSTS_QUERY,
      { start, end, categorySlug: categorySlug ?? null },
      options,
    );

    return {
      items: items ?? [],
      total,
      totalPages: Math.ceil(total / POSTS_PER_PAGE),
    };
  },
);

async function getPrivacyPolicyPageData() {
  const PRIVACY_POLICY_QUERY = `*[_type == "privacyPolicy"]{policyContent}[0]`;

  const privacyPolicyData = await client.fetch<PrivacyPolicyDetails>(
    PRIVACY_POLICY_QUERY,
    {},
    options,
  );

  if (!privacyPolicyData) {
    return null;
  }

  return privacyPolicyData;
}

const getAboutMePageData = cache(async () => {
  const ABOUT_ME_QUERY = `*[_id == "aboutMe"][0]{ 
  metaDescription, 
  mainImage, 
  "mainImageMeta": mainImage.asset->metadata { dimensions, lqip }, 
  altForMainImage, 
  header, 
  subHeader, 
  aboutMeContent }`;

  const aboutMeData = await client.fetch<AboutMeDetails>(
    ABOUT_ME_QUERY,
    {},
    options,
  );

  if (!aboutMeData) {
    return null;
  }

  const { mainImage, mainImageMeta } = aboutMeData;
  const imageData = buildImageData(mainImage, mainImageMeta);

  return { aboutMeData, imageData };
});

export {
  buildImageData,
  getCategoryPageData,
  getResourcePageData,
  getNavData,
  getCategoriesNavData,
  getAllResources,
  getAllTrainings,
  getCategoryResources,
  getSinglePostData,
  getPaginatedPosts,
  getPrivacyPolicyPageData,
  getAboutMePageData,
  POSTS_PER_PAGE,
};
