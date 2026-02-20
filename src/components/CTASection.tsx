import Link from "next/link";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  variant?: "primary" | "purple";
}

export default function CTASection({
  title,
  subtitle,
  buttonText,
  buttonHref,
  variant = "primary",
}: CTASectionProps) {
  const isPrimary = variant === "primary";

  return (
    <section
      className={`relative overflow-hidden ${
        isPrimary
          ? "bg-gradient-to-br from-[#07BAD1] via-[#07BAD1] to-[#0698ab]"
          : "bg-gradient-to-br from-[#9A65A8] via-[#9A65A8] to-[#7e4f8c]"
      }`}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className={`absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10 ${
            isPrimary ? "bg-white" : "bg-white"
          }`}
        />
        <div
          className={`absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-[0.07] ${
            isPrimary ? "bg-white" : "bg-white"
          }`}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-10">
          <Link
            href={buttonHref}
            className={`inline-flex items-center px-8 py-4 text-base font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
              isPrimary
                ? "bg-white text-[#07BAD1] hover:bg-gray-50"
                : "bg-white text-[#9A65A8] hover:bg-gray-50"
            }`}
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
