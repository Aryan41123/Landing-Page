import Image from "next/image";

export function WhyChooseSection() {
  return (
    <section id="accredian-edge" className="bg-white py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
            style={{ fontFamily: "'Circular Std', sans-serif" }}
          >
            The <span className="text-blue-600">Accredian Edge</span>
          </h2>
          <p className="text-gray-600 text-base" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            Key Aspects of <span className="text-blue-500">Our Strategic Training</span>
          </p>
        </div>

        {/* Accredian Edge Image */}
        <div className="flex justify-center w-full">
          {/* Desktop Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-v3.svg"
            alt="The Accredian Edge"
            className="hidden md:block w-full h-auto max-w-full"
          />
          {/* Mobile Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-mobile.svg"
            alt="The Accredian Edge (Mobile)"
            className="block md:hidden w-full h-auto max-w-full"
          />
        </div>
      </div>
    </section>
  );
}
