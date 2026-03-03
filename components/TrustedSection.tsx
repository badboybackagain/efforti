import Image from "next/image";

export default function TrustedSection() {
  return (
    <>
      <section
        className="pt-20 pb-20 bg-black"
        aria-label="success stories hero section"
      >
        <div className="main-container space-y-10 lg:space-y-16">
          <div className="text-center">
            <h1
              className="lg:text-heading-2 max-w-[900px] mx-auto text-white"
              data-ns-animate
              data-delay="0.1"
            >
              Secure & Enterprise-Grade Protection Built for{" "}
              <span className="text-gradient-strong">Today’s Leaders</span>
            </h1>

            <p
              data-ns-animate
              data-delay="0.3"
              className="text-secondary mt-8 max-w-[800px] mx-auto text-white"
            >
              At the core of our platform is a relentless commitment to trust,
              data security, and operational confidence. We understand that
              digital transformation demands more than just features it requires
              a foundation your teams and stakeholders can rely on without
              hesitation.
            </p>
          </div>

          <div className="text-center space-y-[14px]">
            <div className="gap-x-5 flex justify-center mt-4">
              <figure className="h-full">
                <Image
                  src="/images/rewards/aicpa.avif"
                  alt="Efforti leadership layer preview"
                  width={100}
                  height={60}
                  className="w-[100px] object-cover"
                />
              </figure>
              <figure className="h-full">
                <Image
                  src="/images/rewards/gdpr.webp"
                  alt="Efforti leadership layer preview"
                  width={100}
                  height={60}
                  className="w-[100px] object-cover"
                />
              </figure>
              <figure className="h-full">
                <Image
                  src="/images/rewards/iso.webp"
                  alt="Efforti leadership layer preview"
                  width={100}
                  height={60}
                  className="w-[100px] object-cover"
                />
              </figure>
              <figure className="h-full">
                <Image
                  src="/images/rewards/iso2.jpg"
                  alt="Efforti leadership layer preview"
                  width={100}
                  height={60}
                  className="w-[100px] object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
