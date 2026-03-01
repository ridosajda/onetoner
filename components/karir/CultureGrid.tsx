import { Leaf, Users } from "lucide-react";

export default function CultureGrid() {
  const cultures = [
    {
      icon: Leaf,
      title: "Budaya Kerja",
      desc: "Lingkungan kerja yang dinamis, kreatif dan inklusif",
    },
    {
      icon: Users,
      title: "Kolaboratif",
      desc: "Mendorong kerja tim, komunikasi terbuka, dan saling mendukung",
    },
  ];

  return (
    <div className="border-2 border-green-600 rounded-3xl p-5 space-y-6 bg-white">
      {cultures.map((item, i) => {
        const Icon = item.icon;

        return (
          <div key={i} className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center shrink-0">
              <Icon size={22} className="text-white" />
            </div>

            <div>
              <h4 className="font-semibold text-lg text-gray-900">
                {item.title}
              </h4>
              <p className="text-sm text-green-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
