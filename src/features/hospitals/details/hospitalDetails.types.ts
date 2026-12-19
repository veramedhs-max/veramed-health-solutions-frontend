import type {
    HospitalListingCardData,
} from "../listing/hospitalListing.types";

export interface HospitalDetailsDoctorSpecialty {
    _id: string;
    slug: string;
    label: string;
    shortLabel: string;
    iconKey: string;
}

export interface HospitalDetailsDoctor {
    _id: string;
    specialty: HospitalDetailsDoctorSpecialty | null;
    name: string;
    designation: string;
    qualification: string;
    hospital: string;
    city: string;
    experience: string;
    procedures: string;
    expertise: string[];
    image: string;
    whatsappNumber: string;
    order: number;
}

export interface HospitalDetailsDoctorCardData
    extends Omit<HospitalDetailsDoctor, "specialty"> {
    specialties: HospitalDetailsDoctorSpecialty[];
}

export interface HospitalDetailsCertificate {
    _id: string;
    name: string;
    image: HospitalListingCardData["image"];
    issuingOrganization?: string;
    certificateUrl?: string;
    expiryDate?: string;
    verifiedAt?: string;
    order: number;
}

export interface HospitalDetailsData
    extends HospitalListingCardData {
    overview: string;
    certificates: HospitalDetailsCertificate[];
    doctors: HospitalDetailsDoctor[];
}

export interface HospitalDetailsApiResponse {
    status: true;
    message: string;
    data: HospitalDetailsData;
}

export interface HospitalDetailsApiErrorResponse {
    status?: false;
    success?: false;
    message?: string;
    errors?: string[];
}

export type HospitalDetailsRequestState =
    | {
        status: "idle";
    }
    | {
        status: "loading";
    }
    | {
        status: "success";
        data: HospitalDetailsData;
    }
    | {
        status: "error";
        message: string;
        statusCode?: number;
    }
    | {
        status: "not-found";
    };