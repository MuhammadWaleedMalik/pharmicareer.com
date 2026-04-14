import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedStory() {
  return (
    <section className="bg-[#5CAFC5] p-6 rounded-xl mb-8 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-xl font-bold flex items-center gap-2">
          <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-medium">📰 FEATURED</span>
          Healthecareer Today Story
        </h2>
        <span className="bg-[#89898A] text-white px-4 py-1.5 rounded-full text-sm font-medium">
          UK outlines regulatory pathway for space medicines
        </span>
      </div>

      <div className="bg-white rounded-xl p-6 flex flex-col lg:flex-row gap-6 shadow-inner">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            UK outlines regulatory pathway for medicines manufactured in space
          </h3>
          <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
            <p>
              The UK government has announced a new regulatory framework that it considers to be among
              the most advanced in the world for supporting the development of medicines produced in space.
              This initiative provides clearer regulations and guidance for companies interested in studying
              how microgravity conditions can influence pharmaceutical research and manufacturing processes.
            </p>
            <p>
              Producing medicines in space presents several potential benefits. In a microgravity environment,
              scientists can create more precise crystal structures and stable biological materials compared
              to those formed on Earth — potentially contributing to more effective drugs for complicated conditions.
            </p>
            <p>
              Through this regulatory pathway, the UK aims to strengthen cooperation between the space industry
              and the life sciences sector, supporting safety, quality, and regulatory standards for pharmaceutical
              products used on Earth.
            </p>
          </div>
          <Link href="/stories" className="inline-block mt-4 text-[#5CAFC5] hover:text-[#4a9fb5] font-semibold text-sm group">
            Read More <span className="group-hover:ml-1 transition-all">→</span>
          </Link>
        </div>

        <div className="w-full lg:w-[300px] flex-shrink-0">
          <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg group">
            <Image
              src="/space-medicine.png"
              alt="UK medicines manufactured in space regulatory pathway"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#5CAFC5]/80 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <p className="font-bold text-sm leading-tight">Space Pharma Innovation</p>
              <p className="text-xs opacity-90">UK Regulatory Framework 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
