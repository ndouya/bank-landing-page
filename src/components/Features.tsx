const featureData = [
  {
    title: 'Online Banking',
    content: 'Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.',
    icon: '/icon-online.svg',
  },
  {
    title: 'Simple Budgeting',
    content: 'See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.',
    icon: '/icon-budgeting.svg',
  },
  {
    title: 'Fast Onboarding',
    content: 'We don’t do branches. Open your account in minutes online and start taking control of your finances right away.',
    icon: '/icon-onboarding.svg',
  },
  {
    title: 'Open API',
    content: 'Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.',
    icon: '/icon-api.svg',
  },
];


const Features = () => {
  return (
    <section className="bg-light-grayish-blue py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Area */}
        <div className="mb-12 text-center lg:text-left">
          <h2 className="text-3xl lg:text-4xl text-dark-blue mb-6">
            Why choose Digitalbank?
          </h2>
          <p className="text-grayish-blue lg:max-w-2xl">
            We leverage Open Banking to turn your bank account into your financial hub. 
            Control your finances like never before.
          </p>
        </div>

        {/* The Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureData.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Icon */}
              <img src={feature.icon} alt={feature.title} className="mb-6 w-16 h-16" />
              
              {/* Title with Hover */}
              <h3 className="text-xl text-dark-blue mb-4 hover:text-lime-green cursor-pointer transition-colors">
                {feature.title}
              </h3>
              
              {/* Content */}
              <p className="text-grayish-blue text-sm leading-relaxed">
                {feature.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;