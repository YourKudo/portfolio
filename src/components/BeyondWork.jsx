import SmartPhoto from "./SmartPhoto";

const marqueeText = "BEYOND WORK • BEYOND WORK • BEYOND WORK • ";

const galleryPhotos = [
  {
    caption: "Field Trip Days",
    rotation: "-rotate-[2.5deg]",
    scene: "trip",
    src: "/images/beyond/fieldtrip.jpg",
  },
  {
    caption: "Snow in the Himalayas",
    rotation: "rotate-[2deg]",
    scene: "trip",
    src: "/images/beyond/snow.jpg",
  },
  {
    caption: "The Whole Gang",
    rotation: "-rotate-[1.5deg]",
    scene: "friends",
    src: "/images/beyond/gang.jpg",
  },
  {
    caption: "Suited Up",
    rotation: "rotate-[2.5deg]",
    scene: "candid",
    src: "/images/beyond/suited.jpg",
  },
  {
    caption: "Trek with the Boys",
    rotation: "-rotate-[1.5deg]",
    scene: "campus",
    src: "/images/beyond/trek.jpg",
  },
  {
    caption: "Good Company",
    rotation: "rotate-[1.5deg]",
    scene: "friends",
    src: "/images/beyond/crew.jpg",
  },
  {
    caption: "Candid Nights",
    rotation: "-rotate-[2deg]",
    scene: "candid",
    src: "/images/beyond/candid.jpg",
  },
];

function PhotoScene({ scene }) {
  if (scene === "trip") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#6ea1ea_0%,#8ec1ff_55%,#e3d9c6_56%,#d1baa2_100%)]">
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,#d4b08b_0%,#c3956e_100%)]" />
        <div className="absolute left-8 bottom-14 flex gap-3">
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-end gap-1">
              <div className="h-10 w-10 rounded-full bg-[#2b1c19]" />
              <div className="h-16 w-5 rounded-t-full bg-[#1f2533]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene === "campus") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#d8ccb8_0%,#efe5d7_45%,#d4c3b0_100%)]">
        <div className="absolute inset-x-0 top-0 h-16 bg-[repeating-linear-gradient(90deg,#d4c2ac_0_6px,#eadfce_6px_14px)]" />
        <div className="absolute right-6 top-6 flex flex-wrap gap-2">
          {["#ff5d73", "#ffbc42", "#62d26f", "#35a7ff"].map((color) => (
            <span key={color} className="h-8 w-8 rounded-2xl" style={{ backgroundColor: color }} />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-[#3c302a]" />
        <div className="absolute bottom-12 left-12 h-20 w-12 rounded-t-[2rem] bg-[#1b2431]" />
        <div className="absolute bottom-12 left-28 h-24 w-12 rounded-t-[2rem] bg-[#314654]" />
        <div className="absolute bottom-28 left-12 h-10 w-10 rounded-full bg-[#ca8e67]" />
        <div className="absolute bottom-32 left-28 h-10 w-10 rounded-full bg-[#b57955]" />
      </div>
    );
  }

  if (scene === "friends") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#eff4ea_0%,#d4e0be_40%,#a7b97d_100%)]">
        <div className="absolute inset-x-0 top-0 h-14 bg-[#303437]" />
        <div className="absolute left-6 right-6 bottom-8 flex items-end justify-between">
          {[18, 22, 20, 24, 21].map((height, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-[#b98362]" />
              <div className="w-9 rounded-t-[1.2rem] bg-[#5d7aa2]" style={{ height: `${height * 4}px` }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene === "candid") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#ecd7c3_0%,#f8efe7_38%,#d7b89c_100%)]">
        <div className="absolute left-0 top-0 h-full w-16 bg-[#b97a52]" />
        <div className="absolute right-0 top-0 h-full w-16 bg-[#d8c7bc]" />
        <div className="absolute inset-x-8 bottom-8 flex items-end justify-between">
          {[16, 18, 15, 20, 17, 16].map((height, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-[#c58d69]" />
              <div className="w-8 rounded-t-[1rem] bg-[#232f45]" style={{ height: `${height * 4}px` }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene === "cat") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(180deg,#d9d8d2_0%,#f0efe9_100%)]">
        <div className="absolute bottom-0 right-0 h-[48%] w-[74%] rounded-tl-[4rem] bg-[#d0b59e]" />
        <div className="absolute left-[32%] top-[20%] h-28 w-24 rounded-[3rem] bg-[#111111]" />
        <div className="absolute left-[38%] top-[38%] h-16 w-16 rounded-full bg-white" />
        <div className="absolute left-[43%] top-[50%] h-4 w-3 rounded-full bg-[#f4b5bd]" />
        <div className="absolute left-[37%] top-[47%] h-2 w-2 rounded-full bg-black" />
        <div className="absolute left-[49%] top-[47%] h-2 w-2 rounded-full bg-black" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-[linear-gradient(160deg,#372c53_0%,#8d79cf_50%,#e8ddff_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_34%)]" />
      <div className="absolute left-8 top-8 h-20 w-20 rounded-3xl bg-white/20 backdrop-blur-sm" />
      <div className="absolute bottom-8 right-8 h-24 w-24 rounded-full bg-[#ffd565]/80 blur-[1px]" />
      <div className="absolute bottom-8 left-8 right-8 rounded-[1.25rem] bg-white/18 p-4 backdrop-blur-sm">
        <div className="h-2 w-20 rounded-full bg-white/70" />
        <div className="mt-3 h-2 w-28 rounded-full bg-white/45" />
      </div>
    </div>
  );
}

function PolaroidCard({ photo }) {
  return (
    <article
      className={`w-[220px] shrink-0 rounded-[1.4rem] border border-white/10 bg-white/90 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.24)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 sm:w-[240px] lg:w-[260px] ${photo.rotation}`}
    >
      <div className="h-60 overflow-hidden rounded-xl sm:h-64">
        <SmartPhoto
          src={photo.src}
          alt={photo.caption}
          className="h-full w-full object-cover"
          fallback={<PhotoScene scene={photo.scene} />}
        />
      </div>
      <p className="pt-5 text-center text-lg font-semibold tracking-[-0.03em] text-slate-900 sm:text-xl">
        {photo.caption}
      </p>
    </article>
  );
}

function BeyondWork() {
  return (
    <section className="overflow-hidden bg-transparent py-20 sm:py-24">
      <div className="overflow-hidden whitespace-nowrap">
        <div className="animate-marquee inline-flex min-w-max items-center">
          <span className="font-display text-[4rem] font-semibold uppercase leading-none tracking-[0.02em] text-white/88 sm:text-[5rem] lg:text-[6.5rem]">
            {marqueeText.repeat(3)}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-[4rem] font-semibold uppercase leading-none tracking-[0.02em] text-white/88 sm:text-[5rem] lg:text-[6.5rem]"
          >
            {marqueeText.repeat(3)}
          </span>
        </div>
      </div>

      <div className="mt-16 overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="animate-photo-drift flex w-max items-start gap-6 hover:[animation-play-state:paused] sm:gap-8 lg:gap-10">
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="flex items-start gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10">
              {galleryPhotos.map((photo, index) => (
                <PolaroidCard key={`${groupIndex}-${photo.caption}-${index}`} photo={photo} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BeyondWork;
