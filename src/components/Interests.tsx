import { Camera, Music, Trophy, Code } from 'lucide-react';
import Tilt3DCard from './3d/Tilt3DCard';

const Interests = () => {
  const interests = [
    {
      icon: Trophy,
      title: 'Cricket',
      description:
        'Following matches, analyzing player statistics, and understanding game strategies. Cricket fuels my passion for data analysis.',
      image:
        'https://images.pexels.com/photos/618848/pexels-photo-618848.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Camera,
      title: 'Photography',
      description:
        'Capturing moments and telling stories through images. Photography enhances my eye for design and composition.',
      image:
        'https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Music,
      title: 'Music',
      description:
        'Discovering new genres and artists. Music provides inspiration and helps me focus during coding sessions.',
      image:
        'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Code,
      title: 'Technology',
      description:
        'Staying updated with latest tech trends, experimenting with new frameworks, and building innovative solutions.',
      image:
        'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section className="py-24 bg-[#080B12] text-[#F4F7FF] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#F4F7FF] mb-5">
            Beyond <span className="text-[#477BFF]">Coding</span>
          </h2>
          <p className="text-lg text-[#A1AABC] max-w-3xl mx-auto">
            Interests and perspectives that inspire creativity and balance in engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map(({ icon: Icon, title, description, image }) => (
            <Tilt3DCard
              key={title}
              maxTilt={6}
              scale={1.015}
              glareTone="blue"
              className="group studio-solid-card overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/55 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-[#0D111B]/85 border border-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <Icon className="text-[#56D9FF]" size={24} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-[#F4F7FF] mb-2">
                  {title}
                </h3>
                <p className="text-[#A1AABC] text-sm leading-relaxed">{description}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
