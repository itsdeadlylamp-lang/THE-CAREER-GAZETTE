import { useState } from 'react';

interface MagazineCoverSpec {
  id: string;
  title: string;
  issueLabel: string;
  imageUrl: string;
  alt: string;
  mastheadBg: string;
  mastheadText: string;
  coverBg: string;
  coverText: string;
}

const MAGAZINE_COVERS: MagazineCoverSpec[] = [
  {
    id: 'business-today-bschools',
    title: 'Business Today',
    issueLabel: 'Nov 13, 2022 · B-Schools',
    imageUrl: '/assets/aistudio/images__4__8ae47fb1.jpg',
    alt: "Business Today magazine cover featuring India's Best B-Schools survey",
    mastheadBg: '#151412',
    mastheadText: '#FFFDF8',
    coverBg: '#E6ECEE',
    coverText: '#151412',
  },
  {
    id: 'forbes-streaming',
    title: 'Forbes',
    issueLabel: 'Special Issue · Media',
    imageUrl: '/assets/aistudio/images__3__bd5640a7.jpg',
    alt: 'Forbes special issue magazine cover on streaming and entertainment economy',
    mastheadBg: '#0E403A',
    mastheadText: '#FFFFFF',
    coverBg: '#F4EFE4',
    coverText: '#151412',
  },
  {
    id: 'ceo-magazine-iconic',
    title: 'CEO Magazine',
    issueLabel: 'Iconic Women',
    imageUrl: '/assets/aistudio/images__2__970a53ef.jpg',
    alt: 'CEO Magazine Iconic Women edition cover',
    mastheadBg: '#3A3834',
    mastheadText: '#D49A3A',
    coverBg: '#ECE6DA',
    coverText: '#151412',
  },
  {
    id: 'fortune-april',
    title: 'Fortune',
    issueLabel: 'April 2020 · Leadership',
    imageUrl: '/assets/aistudio/images_f49a5f27.jpg',
    alt: 'Fortune magazine cover featuring business transformation and leadership',
    mastheadBg: '#1E1D1B',
    mastheadText: '#E2AC54',
    coverBg: '#F2ECE0',
    coverText: '#151412',
  },
  {
    id: 'business-india-empire',
    title: 'Business India',
    issueLabel: 'Sept 2025 · Corporate',
    imageUrl: '/assets/aistudio/images__1__351d33c0.jpg',
    alt: 'Business India magazine cover story on corporate growth',
    mastheadBg: '#D9261C',
    mastheadText: '#FFFFFF',
    coverBg: '#FBF8F1',
    coverText: '#151412',
  },
  {
    id: 'business-today-bt500',
    title: 'Business Today',
    issueLabel: 'Dec 10, 2023 · BT500',
    imageUrl: '/assets/aistudio/BT-Cover_5701146f.webp',
    alt: "Business Today BT500 special issue featuring India's most valuable companies",
    mastheadBg: '#132448',
    mastheadText: '#F8D43C',
    coverBg: '#EFE7D8',
    coverText: '#151412',
  },
  {
    id: 'business-today-jan2023',
    title: 'Business Today',
    issueLabel: 'Jan 22, 2023 · Strategy',
    imageUrl: '/assets/aistudio/bt_cover_22-jan-2023_09150612.jpg',
    alt: 'Business Today January 2023 magazine cover on contra marketing strategy',
    mastheadBg: '#0C74B8',
    mastheadText: '#FFFFFF',
    coverBg: '#F4EFE6',
    coverText: '#151412',
  },
];

function MagazineCoverCard({ cover }: { cover: MagazineCoverSpec }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="w-[152px] sm:w-[176px] aspect-[3/4] shrink-0 border border-[#151412]/70 dark:border-[#DED6C8]/35 shadow-[3px_3px_0px_rgba(21,20,18,0.14)] dark:shadow-[3px_3px_0px_rgba(0,0,0,0.45)] overflow-hidden relative"
      style={{ backgroundColor: cover.coverBg, color: cover.coverText }}
    >
      {!imgFailed ? (
        <img
          src={cover.imageUrl}
          alt={cover.alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top saturate-[0.94] contrast-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-between">
          <div
            className="px-2.5 py-2 text-center font-serif font-extrabold tracking-tight text-xs sm:text-sm leading-tight border-b border-[#151412]/20"
            style={{ backgroundColor: cover.mastheadBg, color: cover.mastheadText }}
          >
            {cover.title}
          </div>
          <div className="px-3 py-2 flex-1 flex flex-col justify-between">
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] opacity-75">
              {cover.issueLabel}
            </p>
            <p className="font-serif text-xs font-bold leading-snug">
              {cover.alt}
            </p>
            <span className="text-[9px] font-mono uppercase tracking-[0.12em] opacity-65">
              Archive Edition
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function MagazineCoverStrip() {
  const topBase = [...MAGAZINE_COVERS, ...MAGAZINE_COVERS];
  const bottomOrdered = [
    MAGAZINE_COVERS[3],
    MAGAZINE_COVERS[6],
    MAGAZINE_COVERS[1],
    MAGAZINE_COVERS[4],
    MAGAZINE_COVERS[0],
    MAGAZINE_COVERS[5],
    MAGAZINE_COVERS[2],
  ];
  const bottomBase = [...bottomOrdered, ...bottomOrdered];

  const rowOne = [...topBase, ...topBase];
  const rowTwo = [...bottomBase, ...bottomBase];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden flex flex-col justify-between py-2 sm:py-4 opacity-65 dark:opacity-35"
    >
      <div className="overflow-hidden -rotate-1 scale-[1.03]">
        <div className="animate-magazine-strip flex gap-4 sm:gap-5 px-2">
          {rowOne.map((cover, idx) => (
            <MagazineCoverCard key={`top-${cover.id}-${idx}`} cover={cover} />
          ))}
        </div>
      </div>

      <div className="overflow-hidden rotate-1 scale-[1.03]">
        <div className="animate-magazine-strip-reverse flex gap-4 sm:gap-5 px-2">
          {rowTwo.map((cover, idx) => (
            <MagazineCoverCard key={`bot-${cover.id}-${idx}`} cover={cover} />
          ))}
        </div>
      </div>
    </div>
  );
}
