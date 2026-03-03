type ContactLocationContent = {
  heading: string;
  subheading: string;
  cardTitle: string;
  addressLabel: string;
  address: string;
  hoursLabel: string;
  hours: string;
  mapEmbedUrl: string;
};

const defaultContent: ContactLocationContent = {
  heading: "Efforti HQ (India)",
  subheading: "Our Location",
  cardTitle: "Visit our India HQ",
  addressLabel: "Office Address",
  address: "Giga Space IT Park, Viman Nagar, Pune, Maharashtra 411014",
  hoursLabel: "Operating Hours",
  hours: "Monday–Friday, 9 AM–7 PM IST",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1891.122594421765!2d73.91836098862022!3d18.562981545634727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c143eb41d0e5%3A0x4f4b437773786461!2sGIGA%20SPACE%20IT%20PARK%2C%20Clover%20Park%2C%20Viman%20Nagar%2C%20Pune%2C%20Maharashtra%20411014!5e0!3m2!1sen!2sin!4v1768008096603!5m2!1sen!2sin",
};

export function ContactLocationSection({
  content = defaultContent,
}: {
  content?: ContactLocationContent;
}) {
  return (
    <section className="hero-section bg-background-3 relative pb-[100px] pt-24">
      <div className="main-container">
        <div className="flex flex-col items-center justify-center mb-[72px]">
          <div className="w-[95%] max-w-[850px] space-y-4 mx-auto text-center">
            <h2 data-ns-animate data-delay="0.3">
              {content.heading}
            </h2>
            <p data-ns-animate data-delay="0.4">
              {content.subheading}
            </p>
          </div>
        </div>
      </div>
      <div className="main-container px-5 mx-auto">
        <div className="grid grid-cols-12 gap-6 items-stretch">
          <div
            data-ns-animate
            data-delay="0.4"
            className="col-span-12 lg:col-span-5  rounded-2xl p-8  "
          >
            <h3 className="text-heading-5 text-secondary mb-3">
              {content.cardTitle}
            </h3>
            <div className="mt-6 space-y-2 text-secondary/80">
              <p className="font-medium text-secondary">
                {content.addressLabel}
              </p>
              <p className="text-secondary/80 leading-relaxed">
                {content.address}
              </p>
            </div>
            <div className="mt-4 space-y-2 text-secondary/80">
              <p className="font-medium text-secondary">
                {content.hoursLabel}
              </p>
              <p>{content.hours}</p>
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.5"
            className="col-span-12 lg:col-span-7 rounded-2xl overflow-hidden shadow-lg border border-black/5  bg-white "
          >
            <div className="relative aspect-[16/10]">
              <iframe
                // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60502.966421224155!2d73.6760192121739!3d18.599476122255357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bbc048041bef%3A0xd0c9eb5ac3c3dee5!2sHinjawadi%2C%20Pune%2C%20Pimpri-Chinchwad%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1766025401091!5m2!1sen!2sin"
                src={content.mapEmbedUrl}
                width="100%"
                height="100%"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
