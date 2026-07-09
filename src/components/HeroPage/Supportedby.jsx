
import React from "react";
import LazyImage from "../LazyImage";

const Supportedby = () => {
  return (
    <section className="py-6 sm:py-10 lg:py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 text-center mb-14">
          Supported By
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Co-hosted */}
          <div className="bg-gray-100 rounded-3xl p-10 shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">
              Co-hosted
            </h3>

            <div className="bg-white rounded-2xl shadow-md p-8 flex items-center justify-center">
              <LazyImage
                src="https://dummyimage.com/300x120/000/fff&text=TIE+Mangaluru"
                alt="Co-host Logo"
                className="max-h-20 object-contain"
              />
            </div>
          </div>

          {/* Venue Partner */}
          <div className="bg-gray-100 rounded-3xl p-10 shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">
              Venue Partner
            </h3>

            <div className="bg-white rounded-2xl shadow-md p-8 flex items-center justify-center">
              <LazyImage
                src="https://dummyimage.com/300x120/000/fff&text=Wrkwrk"
                alt="Venue Partner Logo"
                className="max-h-20 object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Supportedby;