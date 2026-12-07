export type CompanySectionId = "about" | "why-choose-us" | "contact";

export interface SectionNavItem {
  readonly id: CompanySectionId;
  readonly label: string;
  readonly route: string;
}

export interface TrustMetric {
  readonly value: string;
  readonly label: string;
  readonly accent: "navy" | "crimson" | "teal";
}

export interface CoreValueItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface CompanyAdvantage {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly accent: "teal" | "crimson" | "navy" | "amber";
}

export interface PatientJourneyStep {
  readonly step: string;
  readonly title: string;
  readonly duration: string;
  readonly description: string;
}

export interface ComparisonItem {
  readonly topic: string;
  readonly withoutVeramed: string;
  readonly withVeramed: string;
}

export interface RegionServedItem {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
  readonly route: string;
}

export interface HospitalPartnerItem {
  readonly name: string;
  readonly city: string;
  readonly accreditation: string;
}
