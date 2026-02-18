const AboutSection = () => {
  return (
    <section className="bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* Background decorative blob */}
        <div className="hidden lg:block bg-gray-50 absolute top-0 bottom-0 left-3/4 w-screen" />

        <div className="mx-auto text-base max-w-prose lg:grid lg:grid-cols-2 lg:gap-8 lg:max-w-none">
          <div>
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">The Instructor</h2>
            <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              ROWELL
            </h3>
          </div>
        </div>

        <div className="mt-8 lg:grid lg:grid-cols-2 lg:gap-8">
          
          {/* LEFT COLUMN: Image */}
          <div className="relative lg:row-start-1 lg:col-start-2">
            <svg
              className="hidden lg:block absolute top-0 right-0 -mt-20 -mr-20 block h-42 w-42 text-gray-100"
              fill="currentColor"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="50,0 100,0 50,100 0,100" />
            </svg>
            <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
              <figure>
                <div className="aspect-w-12 aspect-h-7 lg:aspect-none">
                  <img
                    className="rounded-lg shadow-lg object-cover object-center w-full h-[500px]"
                    src="https://media.licdn.com/dms/image/v2/D5603AQF5nIhu4d4vDw/profile-displayphoto-shrink_200_200/B56ZfB9p4OGQAc-/0/1751305855271?e=1772668800&v=beta&t=b4Cb-KL0pc8lkYnVAgZEYeE22lo13RAjfBb_H45Dvvc"
                    alt="Instructor teaching"
                    width={1184}
                    height={1376}
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* RIGHT COLUMN: Content */}
          <div className="mt-8 lg:mt-0">
            <div className="text-base max-w-prose mx-auto lg:max-w-none">
              <p className="text-lg text-gray-500 mb-5">
                "I started my journey 5 years ago with nothing but a laptop and a desire for freedom. Today, I run a 6-figure agency and help others do the same."
              </p>
            </div>
            
            <div className="prose prose-blue text-gray-500 mx-auto lg:max-w-none lg:row-start-1 lg:col-start-1">
              <p>
                Before becoming a VA, I was stuck in the corporate grind, trading my time for a paycheck that barely covered the bills. I knew there had to be a better way.
              </p>
              <p>
                I discovered the world of Virtual Assistance and spent years mastering the skills of administration, social media management, and client relations.
              </p>
              
              <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">My Mission</h3>
              <p>
                My goal is simple: To help 1,000 students break free from the 9-5 and build a career they love. I don't just teach theory; I teach the exact strategies I use with my own clients every single day.
              </p>

              {/* STATS GRID */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-200 pt-6">
                <div>
                  <span className="block text-2xl font-bold text-blue-600">5+</span>
                  <span className="block text-sm text-gray-500">Years Experience</span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-blue-600">500+</span>
                  <span className="block text-sm text-gray-500">Students Mentored</span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-blue-600">100%</span>
                  <span className="block text-sm text-gray-500">Commitment</span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-blue-600">Top 1%</span>
                  <span className="block text-sm text-gray-500">Rated Instructor</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;