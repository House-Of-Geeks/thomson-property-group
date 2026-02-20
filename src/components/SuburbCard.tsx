import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

interface SuburbCardProps {
  name: string;
  slug: string;
  medianHouse?: string;
  description?: string;
  image?: string;
}

export default function SuburbCard({
  name,
  slug,
  medianHouse,
  description,
  image,
}: SuburbCardProps) {
  const truncated =
    description && description.length > 120
      ? description.slice(0, 120).trimEnd() + "..."
      : description;

  return (
    <Link href={`/suburbs/${slug}`} className="group block h-full">
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
        {/* Image */}
        <div className="relative h-48 sm:h-52 bg-gray-100 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={`${name} suburb`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#07BAD1]/20 to-[#9A65A8]/20 flex items-center justify-center">
              <span className="text-4xl font-bold text-white/30">
                {name.charAt(0)}
              </span>
            </div>
          )}

          {/* Median price badge */}
          {medianHouse && (
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              Median: {medianHouse}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#07BAD1] transition-colors">
            {name}
          </h3>

          {truncated && (
            <p className="mt-2 text-sm text-gray-500 leading-relaxed">
              {truncated}
            </p>
          )}

          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#07BAD1]">
            <span>Explore</span>
            <HiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
