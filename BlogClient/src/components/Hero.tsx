import heroBook from "../assets/images/hero-book.png";

export default function Hero() {
  return (
    <section className="relative min-h-[425px] w-full overflow-hidden bg-hero-dark">

      {/* Background Image */}
      <img
        src={heroBook}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(25,12,42,0.86) 0%, rgba(25,12,42,0.38) 41%, rgba(25,12,42,0) 70%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 py-[72px] md:px-[56px]">
        <div className="flex max-w-[515px] flex-col items-start gap-4">

          <span className="rounded-full bg-[#6938ba] px-[11px] py-[5px] text-[11px] font-semibold tracking-[1.1px] text-white uppercase">
            Personal Blog
          </span>

          <h1 className="font-display text-[44px] leading-[1.12] tracking-[-1.92px] text-white md:text-[64px]">
            Ideas worth sharing
          </h1>

          <p className="max-w-[420px] text-[17px] leading-[1.45] text-[#e9ddf7]">
            Write about code, design, and learning.
            Discover what other authors have learned.
          </p>

        </div>
      </div>

    </section>
  );
}