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
    <section className="py-20 bg-white text-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#050505] mb-6">
            Beyond <span className="underline decoration-emerald-500 decoration-[3px] underline-offset-8">Coding</span>
          </h2>
          <p className="text-xl text-black/60 max-w-3xl mx-auto">
            My interests and hobbies that inspire creativity and balance in my life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {interests.map(({ icon: Icon, title, description, image }) => (
            <Tilt3DCard
              key={title}
              maxTilt={8}
              scale={1.02}
              glareTone="dark"
              className="group ivory-card rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-black/20 opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#050505]/85 border border-white/25 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Icon className="text-white" size={28} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#050505] mb-3">{title}</h3>
                <p className="text-black/65 text-sm leading-relaxed">{description}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="obsidian-card text-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto border border-black">
            <h3 className="text-2xl font-bold text-white mb-4">Life Philosophy</h3>
            <p className="text-lg text-white/75 leading-relaxed">
              I believe that the best developers are well-rounded individuals who draw inspiration from diverse experiences.
              Whether it&apos;s the strategic thinking from cricket, the aesthetic sense from photography, the rhythm from music,
              or the problem-solving from technology - each interest contributes to my growth as both a developer and a person.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interests;
