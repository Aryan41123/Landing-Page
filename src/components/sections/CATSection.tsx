import Image from "next/image";

export function CATSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-gray-600 text-sm md:text-base font-semibold mb-2" style={{ fontFamily: "'Circular Std', sans-serif" }}>
            Our Proven Approach to{" "}
            <span className="text-blue-500 font-bold">Learning Excellence</span>
          </p>
        </div>

        {/* CAT Framework Image */}
        <div className="flex justify-center items-center">
          <Image
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/catV2.svg"
            alt="CAT Framework"
            width={1000}
            height={400}
            className="w-full max-w-[1000px] h-auto"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
