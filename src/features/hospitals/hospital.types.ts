export interface RawHospitalImageObj {
    readonly url?: string;
    readonly secure_url?: string;
    readonly src?: string;
    readonly alt?: string;
    readonly publicId?: string;
}

export type RawHospitalImageField = string | RawHospitalImageObj;

export interface RawHospitalSpecialtyObj {
    readonly _id?: string;
    readonly name?: string;
    readonly title?: string;
    readonly label?: string;
    readonly shortLabel?: string;
}

export interface RawHospitalLocationObj {
    readonly address?: string;
    readonly city?: string;
    readonly state?: string;
    readonly country?: string;
}

export interface RawHospitalApiItem {
    readonly _id?: string;
    readonly id?: string;
    readonly slug?: string;
    readonly name?: string;
    readonly title?: string;
    readonly hospitalType?: string;
    readonly type?: string;
    readonly category?: string;
    readonly tagline?: string;
    readonly shortDescription?: string;
    readonly description?: string;
    readonly overview?: string;
    readonly about?: string;
    readonly image?: RawHospitalImageField;
    readonly coverImage?: RawHospitalImageField;
    readonly bannerImage?: RawHospitalImageField;
    readonly thumbnail?: RawHospitalImageField;
    readonly logo?: RawHospitalImageField;
    readonly images?: readonly RawHospitalImageField[];
    readonly gallery?: readonly RawHospitalImageField[];
    readonly city?: string;
    readonly state?: string;
    readonly country?: string;
    readonly address?: string;
    readonly location?: string | RawHospitalLocationObj;
    readonly accreditation?: string | readonly string[];
    readonly accreditations?: readonly string[];
    readonly certifications?: readonly string[];
    readonly beds?: number | string;
    readonly bedCount?: number | string;
    readonly totalBeds?: number | string;
    readonly icuBeds?: number | string;
    readonly establishedYear?: number | string;
    readonly established?: number | string;
    readonly foundedYear?: number | string;
    readonly rating?: number | string;
    readonly patientRating?: number | string;
    readonly doctorsCount?: number | string;
    readonly totalDoctors?: number | string;
    readonly totalSpecialities?: number | string;
    readonly totalSpecialties?: number | string;
    readonly specialties?: ReadonlyArray<string | RawHospitalSpecialtyObj>;
    readonly specialities?: ReadonlyArray<string | RawHospitalSpecialtyObj>;
    readonly keySpecialties?: ReadonlyArray<string | RawHospitalSpecialtyObj>;
    readonly departments?: ReadonlyArray<string | RawHospitalSpecialtyObj>;
    readonly centersOfExcellence?: ReadonlyArray<
        string | RawHospitalSpecialtyObj
    >;
    readonly isFeatured?: boolean;
    readonly isActive?: boolean;
    readonly order?: number;
}

export interface FeaturedHospitalsApiResponse {
    readonly success?: boolean;
    readonly message?: string;
    readonly count?: number;
    readonly data?: readonly RawHospitalApiItem[];
    readonly hospitals?: readonly RawHospitalApiItem[];
}

export interface FeaturedHospital {
    readonly id: string;
    readonly slug: string;
    readonly name: string;
    readonly hospitalTypeLabel: string;
    readonly locationLabel: string;
    readonly image: string;
    readonly imageAlt: string;
    readonly accreditations: readonly string[];
    readonly totalSpecialitiesLabel: string | null;
    readonly bedsLabel: string | null;
    readonly establishedLabel: string | null;
    readonly doctorsLabel: string | null;
    readonly ratingLabel: string | null;
    readonly shortDescription: string;
    readonly specialties: readonly string[];
    readonly detailPath: string;
    readonly order: number;
}
