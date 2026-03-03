import Image from "next/image";

export default function SocialProofSection() {
  return (
    //             <!-- =========================
    // CTA section
    // ===========================-->
    <section className="pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px] bg-background-2 ">
      <div className="main-container">
        <div className="text-center">
          <h2 data-ns-animate data-delay="0.1" className="mb-3">
            Efforti is trusted by modern, <br className="hidden lg:block" />
            <span className="text-gradient-strong">fast-moving teams</span>
          </h2>

          <div className="gap-x-5 flex justify-center mt-4">
            <figure className="h-full">
              <Image
                src="/images/rewards/aicpa.avif"
                alt="Efforti leadership layer preview"
                className="w-[100px] object-cover"
                width={100}
                height={60}
              />
            </figure>
            <figure className="h-full">
              <Image
                src="/images/rewards/gdpr.webp"
                alt="Efforti leadership layer preview"
                className="w-[100px] object-cover"
                width={100}
                height={60}
              />
            </figure>
            <figure className="h-full">
              <Image
                src="/images/rewards/iso.webp"
                alt="Efforti leadership layer preview"
                className="w-[100px] object-cover"
                width={100}
                height={60}
              />
            </figure>
            <figure className="h-full">
              <Image
                src="/images/rewards/iso2.jpg"
                alt="Efforti leadership layer preview"
                className="w-[100px] object-cover"
                width={100}
                height={60}
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
