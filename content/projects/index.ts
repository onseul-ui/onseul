import type { Project } from "../types";
import { productInfoQuality } from "./product-info-quality";
import { categoryStructure } from "./category-structure";
import { adminSystem } from "./admin-system";
import { unitPrice } from "./unit-price";
import { externalMallFulfillment } from "./external-mall-fulfillment";
import { parcelDeliveryPolicy } from "./parcel-delivery-policy";
import { bakeryPriceAdjustment } from "./bakery-price-adjustment";
import { preListingQualityCheck } from "./pre-listing-quality-check";
import { detailPageGuideline } from "./detail-page-guideline";
import { productNamingStandard } from "./product-naming-standard";

/** 새 프로젝트는 파일을 추가한 뒤 이 배열에 넣으면 됩니다. */
const all: Project[] = [
  productInfoQuality,
  categoryStructure,
  adminSystem,
  unitPrice,
  externalMallFulfillment,
  parcelDeliveryPolicy,
  bakeryPriceAdjustment,
  preListingQualityCheck,
  detailPageGuideline,
  productNamingStandard,
];

export const projects: Project[] = all
  .filter((p) => p.visible)
  .sort((a, b) => a.order - b.order);

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
export const detailProjects = projects.filter((p) => p.hasDetail);

export function getProject(slug: string): Project | undefined {
  return detailProjects.find((p) => p.slug === slug);
}

/** 표시 순서상 현재 프로젝트 다음 n개 (순환) */
export function getRelatedProjects(slug: string, n = 3): Project[] {
  const list = detailProjects;
  const i = list.findIndex((p) => p.slug === slug);
  if (i < 0) return list.slice(0, n);
  const out: Project[] = [];
  for (let k = 1; k <= list.length - 1 && out.length < n; k++) {
    out.push(list[(i + k) % list.length]);
  }
  return out;
}
