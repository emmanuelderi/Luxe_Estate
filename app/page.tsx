"use client";

import Navbar from "@/components/Navbar";
import SearchHero from "@/components/SearchHero";
import FeaturedPropertyCard from "@/components/FeaturedPropertyCard";
import PropertyCard from "@/components/PropertyCard";
import { featuredProperties, newInMarketProperties } from "@/data/mockProperties";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <SearchHero />

        {/* Featured Collections Section */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark ">
                {t('featured_collections')}
              </h2>
              <p className="text-nordic-muted mt-1 text-sm">
                {t('featured_collections_sub')}
              </p>
            </div>
            <a
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity"
              href="#"
            >
              {t('view_all')} <span className="material-icons text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProperties.map((property) => (
              <FeaturedPropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>

        {/* New in Market Section */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark ">
                {t('new_in_market')}
              </h2>
              <p className="text-nordic-muted mt-1 text-sm">
                {t('new_in_market_sub')}
              </p>
            </div>
            <div className="hidden md:flex bg-white  p-1 rounded-lg">
              <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">
                {t('filter_all')}
              </button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark :text-white">
                {t('filter_buy')}
              </button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark :text-white">
                {t('filter_rent')}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newInMarketProperties.map((property) => (
              <div key={property.id}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-white  border border-nordic-dark/10  hover:border-mosque hover:text-mosque text-nordic-dark  font-medium rounded-lg transition-all hover:shadow-md">
              {t('load_more')}
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
