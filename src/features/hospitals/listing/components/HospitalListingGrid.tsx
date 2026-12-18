import HospitalListingCard from "./HospitalListingCard";

import type {
    HospitalListingCardData,
} from "../hospitalListing.types";

interface HospitalListingGridProps {
    hospitals: readonly HospitalListingCardData[];
}

const HospitalListingGrid = ({
    hospitals,
}: HospitalListingGridProps) => {
    if (hospitals.length === 0) {
        return null;
    }

    return (
        <ul
            aria-label="Hospital listings"
            className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6"
        >
            {hospitals.map((hospital) => (
                <li
                    key={hospital._id}
                    className="h-full min-w-0"
                >
                    <HospitalListingCard hospital={hospital} />
                </li>
            ))}
        </ul>
    );
};

export default HospitalListingGrid;