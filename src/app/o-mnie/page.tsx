import { Metadata } from "next";
import { notFound } from "next/navigation";

import LayoutWrapper from "@/components/Layout/LayoutWrapper/LayoutWrapper";
import MainBanner from "@/components/HomePage/MainBanner/MainBanner";
import HeroArticle from "@/components/HomePage/HeroArticle/HeroArticle";
import { getAboutMePageData } from "@/utils/sanityPageData";
import { baseOpenGraph, baseTwitter } from "@/utils/metadata";

const ABOUT_ME_PATH = "/o-mnie";

export async function generateMetadata(): Promise<Metadata> {
  const aboutMePageData = await getAboutMePageData();

  if (!aboutMePageData) {
    return {};
  }

  const title = "O mnie – kosmetolog i dietetyk kliniczny | Olga Noszczyk";
  const description = aboutMePageData.aboutMeData.metaDescription;

  return {
    alternates: { canonical: ABOUT_ME_PATH },
    title: { absolute: title },
    description,
    // spread the site-wide defaults: a page's openGraph/twitter replaces the
    // layout's instead of merging, which would drop the image and site name
    openGraph: { ...baseOpenGraph, title, description, url: ABOUT_ME_PATH },
    twitter: { ...baseTwitter, title, description },
  };
}

export default async function AboutMe() {
  const routesData = [{ routeName: "O mnie" }];

  const aboutMePageData = await getAboutMePageData();

  if (!aboutMePageData) {
    return notFound();
  }

  const { aboutMeData, imageData } = aboutMePageData;
  const { aboutMeContent, header, subHeader, altForMainImage } = aboutMeData;

  return (
    <LayoutWrapper breadcrumbData={routesData}>
      <MainBanner
        headerText="O mnie"
        customImage={{ ...imageData.img, blurDataURL: imageData.base64 }}
        customAlt={altForMainImage}
        objectPosition={imageData.objectPosition}
      />
      <HeroArticle
        headerText={header}
        subheaderText={subHeader}
        portableArticleContent={aboutMeContent}
      />
    </LayoutWrapper>
  );
}
