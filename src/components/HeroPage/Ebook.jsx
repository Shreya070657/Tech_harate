
import React from 'react';
import LazyImage from '../LazyImage';

import Ebookbg1 from '../../assets/images/0calls.webp';
import Ebookbg2 from '../../assets/images/restart-guide.webp';
import Ebookbg3 from '../../assets/images/Ebook.webp';

const ebooks = [
  {
    id: 1,
    image: Ebookbg2,
    file: '/Ebook/restart-career.pdf',
  },
  {
    id: 2,
    image: Ebookbg1,
    file: '/Ebook/100-applications.pdf',
  },
  {
    id: 3,
    image: Ebookbg3,
    file: '/Ebook/survive-IT.pdf',
  },
];

const Ebook = () => {
  return (
    <section
      id="ebook"
      className="w-full py-12 lg:py-20 px-5 relative"
    >
      <style>{`
        .ebook-card {
          transition: all 0.35s ease;
          box-shadow: 0 10px 35px rgba(0,0,0,0.08);
        }

        .ebook-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(4,27,63,0.12);
        }

        .ebook-image-wrap {
          overflow: hidden;
          border-radius: 22px;
        }

        .ebook-image {
          transition: transform 0.4s ease;
        }

        .ebook-card:hover .ebook-image {
          transform: scale(1.03);
        }

        .ebook-btn {
          background-color: rgb(4,27,63);
          transition: all 0.3s ease;
        }

        .ebook-btn:hover {
          background-color: #102B73;
          transform: translateY(-2px);
        }
      `}</style>

      <div className="max-w-6xl mx-auto relative z-[2]">

        {/* HEADER */}
        <div className="flex flex-col items-center text-center">

          <h2
            className="max-w-4xl leading-[1.02] font-bold tracking-[-2px] text-[#06164F]"
            style={{
              fontSize: "clamp(28px, 4.5vw, 52px)",
              fontFamily: "'Sora', sans-serif",
            }}
          >
            Check our{" "}
            <span className="text-[#D68A2E]">
              Free Ebooks
            </span>
          </h2>

          {/* Underline */}
          <div className="flex items-center gap-3 mt-8 mb-8">
            <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>

            <div className="w-3 h-3 rotate-45 border-2 border-[#D68A2E]"></div>

            <div className="w-16 h-[2px] bg-[#D68A2E]/40"></div>
          </div>

        </div>

        {/* EBOOK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {ebooks.map((ebook) => (
            <div
              key={ebook.id}
              className="ebook-card bg-white rounded-[28px] p-4 border border-gray-100 flex flex-col"
            >

              {/* IMAGE */}
              <div className="ebook-image-wrap">
                <LazyImage
                  src={ebook.image}
                  alt="ebook"
                  className="ebook-image w-full aspect-[4/5] object-cover"
                />
              </div>

              {/* BUTTON */}
              <div className="pt-5">

                <a
                  href={ebook.file}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ebook-btn inline-flex items-center justify-center gap-2 w-full px-5 py-4 text-white rounded-full font-semibold text-lg"
                >
                  ⬇ Download Ebook
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Ebook;