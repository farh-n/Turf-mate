import type { Turf } from "../../types/turf";

interface SportsPricingProps {
  turf: Turf;
}

const SportsPricing = ({ turf }: SportsPricingProps) => {
  return (
    <section>
      <h2 className="text-2xl font-bold">
        Sports & Pricing
      </h2>
      <div className="mt-6 max-w-xl space-y-3">
        {turf.offerings.map((offering) => (
          <div
            key={offering.sport}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <p>{offering.sport}</p>
            <p className="text-lime-400">
              ₹{offering.pricePerHour}/hr
            </p>
          </div>
        ))}
      </div>
      <hr className="my-10 border-white/10" />
    </section>
  )
}

export default SportsPricing;