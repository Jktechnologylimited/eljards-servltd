const brands = ["Jinko", "Growatt", "Deye", "LONGi", "Canadian Solar", "Luminous"];

export default function TrustedBrands() {
  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="text-sm font-semibold tracking-wide text-gray-500 mb-8">
          TRUSTED BRANDS &amp; PARTNERS
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-xl font-bold text-gray-400 hover:text-brand-primary transition-colors tracking-tight"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
