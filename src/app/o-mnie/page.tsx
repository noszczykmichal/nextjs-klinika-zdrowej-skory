import { Metadata } from "next";
import { notFound } from "next/navigation";

import LayoutWrapper from "@/components/Layout/LayoutWrapper/LayoutWrapper";
import MainBanner from "@/components/HomePage/MainBanner/MainBanner";
import HeroArticle from "@/components/HomePage/HeroArticle/HeroArticle";
import { getAboutMePageData } from "@/utils/sanityPageData";

export const metadata: Metadata = {
  alternates: {
    canonical: "/o-mnie",
  },
};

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
