  const features = [
    {
      title: "Экстремальное вождение на горном велосипеде",
      description: "Conquering mountains with precision and power",
      icon: "🏔️",
      link: "Подробнее",
    },
    {
      title: "Велосипеды для профессионалов",
      description: "Professional grade performance and reliability",
      icon: "🎯",
      link: "Подробнее",
    },
    {
      title: "Долгая поездка на шоссейном велосипеде",
      description: "Endurance and comfort for long-distance rides",
      icon: "🛣️",
      link: "Подробнее",
    },
  ];

const Features = () => {


  return (
    <section className="bg-gradient-to-r from-black via-black to-orange-900 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-card p-8 rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg group"
            >
              <div className="mb-6">
                <span className="text-3xl">{feature.icon}</span>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-6">
                {feature.description}
              </p>

              <a
                href="#"
                className="text-primary font-semibold hover:text-orange-400 transition-colors inline-block"
              >
                {feature.link}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
