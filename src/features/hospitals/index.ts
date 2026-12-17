export { default as FeaturedHospitalCard } from "./components/FeaturedHospitalCard";
export { default as FeaturedHospitalSkeleton } from "./components/FeaturedHospitalSkeleton";
export { default as FeaturedHospitalsSection } from "./components/FeaturedHospitalsSection";

export { useFeaturedHospitals } from "./hooks/useFeaturedHospitals";

export {
    HOSPITAL_API_ENDPOINTS,
    HOSPITAL_DEFAULTS,
    HOSPITAL_ROUTES,
} from "./hospital.constants";

export type {
    FeaturedHospital,
    FeaturedHospitalsApiResponse,
    RawHospitalApiItem,
} from "./hospital.types";
