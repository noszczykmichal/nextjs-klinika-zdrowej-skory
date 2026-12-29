import type { HTMLInputTypeAttribute, SetStateAction, Dispatch } from "react";

import type { PortableTextBlock } from "next-sanity";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

export type IconVariants = "facebook" | "instagram" | "booksy";

interface SlugField {
  current: string;
}

export interface SocialIcon {
  name: IconVariants;
  href: string;
  className: string;
}

export interface CategoryDetails {
  title: string;
  categorySlug: SlugField;
}

export interface BannerImageData {
  img: {
    src: string;
    height: number;
    width: number;
  };
  base64: string;
  /** CSS `object-position` from the Sanity hotspot; undefined when none is set */
  objectPosition?: string;
}

interface BaseContentData {
  title: string;
  altForMainImage: string;
  summary: string;
}

export interface BannerData extends BaseContentData {
  imageData: BannerImageData | null;
}

export interface ListItemData extends BannerData {
  _id?: string;
  category: CategoryDetails;
  slug?: SlugField;
  mainImage: SanityImageSource;
}

export interface PostDetails extends ListItemData {
  publishedAt: string;
  postContent: PortableTextBlock[];
  treatmentCategory: {
    categorySlug: { current: string };
  } | null;
  treatment: {
    treatmentCategory: {
      categorySlug: { current: string };
    } | null;
    treatmentSlug: SlugField;
  } | null;
  mainImageMeta: ImageMeta;
}

export interface Resource extends BaseContentData {
  description: PortableTextBlock[];
  mainImage: SanityImageSource;
  mainImageMeta: ImageMeta;
}

export interface ResourceDetails extends Resource {
  metaDescription: string;
  category: CategoryDetails;
}

export interface ImageMeta {
  dimensions: { width: number; height: number };
  lqip?: string;
}

export interface ResourceCategory extends Resource {
  _id: string;
  categorySlug: SlugField;
}

export type TopLevelRoute = "blog" | "zabiegi" | "szkolenia";

export interface RouteData {
  routeName: string;
  url?: string;
}

export interface HeroArticleData {
  id: number;
  paragraphContent: string;
  padding?: boolean;
  bold?: boolean;
}

export interface FormFieldConfig {
  component?: "input" | "textarea" | "select";
  type?: HTMLInputTypeAttribute;
  name: keyof FormValues;
  label: string;
  validator: (v: unknown) => string | undefined;
  wrapperClassName?: string;
}

export interface ErrorState {
  errorMessage: string;
  hasError: boolean;
}

export interface GalleryImage {
  _key: string;
  alt?: string;
  asset: {
    url: string;
    metadata: { dimensions: { width: number; height: number }; lqip?: string };
  };
}

export interface NavigationDataInterface {
  [key: string]: Partial<ListItemData>[];
}

export type ResourceType = "treatment" | "training" | "post";

export interface NavConfigItem {
  id: string;
  label: string;
  href: string;
  resourceType?: ResourceType;
}

export interface BasicEntityReference {
  _id: string;
  title: string;
}

export interface FormValues {
  full_name: string;
  email: string;
  tel: number;
  message: string;
  name: string;
  surname: string;
  selected_training: string;
  privacy_policy: boolean;
}

export interface SitemapResourceEntry {
  slug: string;
  categorySlug: string;
  _updatedAt: string;
}

export interface SitemapCategoryEntry {
  slug: string;
  _updatedAt: string;
}

export interface PrivacyPolicyDetails {
  policyContent: PortableTextBlock[];
}

export interface AboutMeDetails extends Pick<
  ResourceDetails,
  "metaDescription" | "mainImage" | "mainImageMeta" | "altForMainImage"
> {
  header: string;
  subHeader: string;
  aboutMeContent: PortableTextBlock[];
}

export type ResourceCategoryType =
  "treatmentCategory" | "trainingCategory" | "postCategory";

export type MainRoute = "zabiegi" | "szkolenia" | "blog";

interface InputData {
  [key: string]: string;
}

export interface FormControls {
  handleSubmit: () => void;
  submitting: boolean | undefined;
  submitSucceeded: boolean | undefined;
  formRestartHandler: (_initialValues?: Partial<InputData> | undefined) => void;
  errorData: ErrorState;
  setErrorHandler: Dispatch<SetStateAction<ErrorState>>;
}
