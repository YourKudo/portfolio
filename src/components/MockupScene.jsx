// CSS-only product mockups used both in the home work cards and on the
// individual project detail pages. Keyed by a project's `theme`.
function MockupScene({ theme }) {
  if (theme === "product") {
    return (
      <div className="relative h-full w-full">
        <div className="absolute right-10 top-4 h-48 w-[18rem] rounded-[1.5rem] bg-white p-3 shadow-[0_30px_60px_rgba(0,0,0,0.36)]">
          <div className="h-full rounded-[1rem] bg-neutral-100 p-3">
            <div className="flex gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
            </div>
            <div className="mt-4 grid grid-cols-[64px_1fr] gap-3">
              <div className="space-y-2">
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="h-8 rounded-lg bg-neutral-200" />
                ))}
              </div>
              <div className="space-y-3">
                <div className="h-8 rounded-xl bg-white" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-xl bg-white" />
                  <div className="h-20 rounded-xl bg-white" />
                </div>
                <div className="h-20 rounded-xl bg-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 w-[22rem] rotate-[8deg] rounded-[1.8rem] bg-white p-3 shadow-[0_34px_72px_rgba(0,0,0,0.42)]">
          <div className="h-[16rem] rounded-[1.2rem] bg-neutral-100 p-4">
            <div className="space-y-3">
              {[0, 1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="h-7 rounded-xl bg-white" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "mobile") {
    return (
      <div className="relative h-full w-full">
        <div className="absolute left-6 top-2 h-56 w-28 rounded-[2rem] bg-white p-2 shadow-[0_28px_54px_rgba(0,0,0,0.32)]">
          <div className="h-full rounded-[1.6rem] bg-neutral-100 p-2">
            <div className="space-y-2">
              <div className="h-12 rounded-xl bg-blue-100" />
              <div className="h-16 rounded-xl bg-white" />
              <div className="h-20 rounded-xl bg-white" />
              <div className="h-10 rounded-xl bg-blue-50" />
            </div>
          </div>
        </div>

        <div className="absolute left-36 top-0 h-48 w-24 rounded-[2rem] bg-white p-2 shadow-[0_28px_54px_rgba(0,0,0,0.28)]">
          <div className="h-full rounded-[1.5rem] bg-neutral-100 p-2">
            <div className="space-y-2">
              <div className="h-16 rounded-xl bg-white" />
              <div className="h-18 rounded-xl bg-blue-50" />
              <div className="h-10 rounded-xl bg-white" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-8 h-[19rem] w-40 rounded-[2.2rem] bg-white p-2 shadow-[0_28px_54px_rgba(0,0,0,0.34)]">
          <div className="h-full rounded-[1.7rem] bg-neutral-100 p-3">
            <div className="space-y-3">
              <div className="h-12 rounded-xl bg-blue-50" />
              <div className="h-16 rounded-xl bg-white" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-xl bg-white" />
                <div className="h-14 rounded-xl bg-white" />
              </div>
              <div className="h-16 rounded-xl bg-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "data") {
    return (
      <div className="relative h-full w-full">
        <div className="absolute right-8 top-4 h-52 w-[20rem] rounded-[1.6rem] bg-white p-3 shadow-[0_30px_60px_rgba(0,0,0,0.36)]">
          <div className="h-full rounded-[1.1rem] bg-neutral-100 p-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-3 h-10 rounded-xl bg-emerald-50" />
              {[0, 1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="h-16 rounded-xl bg-neutral-100" />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 h-56 w-80 rotate-[6deg] rounded-[1.8rem] bg-white p-3 shadow-[0_34px_72px_rgba(0,0,0,0.4)]">
          <div className="h-full rounded-[1.2rem] bg-neutral-100 p-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 h-12 rounded-xl bg-white" />
              <div className="h-28 rounded-xl bg-white" />
              <div className="h-28 rounded-xl bg-emerald-50" />
              <div className="col-span-2 h-14 rounded-xl bg-white" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div className="absolute right-12 top-6 h-48 w-72 rounded-[1.6rem] bg-white p-3 shadow-[0_30px_60px_rgba(0,0,0,0.34)]">
        <div className="h-full rounded-[1.1rem] bg-neutral-100 p-4">
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-16 rounded-xl bg-white" />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-56 w-80 rotate-[6deg] rounded-[1.8rem] bg-white p-3 shadow-[0_34px_72px_rgba(0,0,0,0.38)]">
        <div className="h-full rounded-[1.2rem] bg-neutral-100 p-4">
          <div className="flex items-center justify-between">
            <div className="h-10 w-24 rounded-xl bg-cyan-100" />
            <div className="h-10 w-16 rounded-xl bg-white" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="h-28 rounded-xl bg-white" />
            <div className="h-28 rounded-xl bg-white" />
            <div className="col-span-2 h-16 rounded-xl bg-cyan-50" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MockupScene;
