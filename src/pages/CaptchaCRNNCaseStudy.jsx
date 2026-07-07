import { CaseFigure, H2, P, S, EM, Code, UL, OL } from "../components/caseStudy";

// Full custom case study for the "Reading Distorted Text with a CRNN" (CAPTCHA)
// AI project. Rendered by ProjectDetail.jsx inside the shared page shell.
// Drop images into: public/case-studies/captcha-crnn/
//   - crnn-architecture.svg
//   - crnn-results.png

const META = ["~5 min read", "PyTorch · ResNet-18 · CTC Loss · Colab T4"];

const links = [
  {
    label: "GitHub Repo",
    href: "https://github.com/yourname/captcha-crnn",
    external: true,
  },
];

function CaptchaCRNNCaseStudy() {
  return (
    <article className="mt-10">
      {/* ===== HEADER ===== */}
      <header className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/85">
          Deep Learning · Computer Vision · OCR
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
          Reading Distorted Text with a CRNN
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
          Your brain reads CAPTCHAs in milliseconds. Mine certainly does. But
          making a neural network do it turned out to involve a lot of decisions
          I didn&apos;t expect.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-white/45">
          {META.map((item, index) => (
            <span key={item} className="flex items-center gap-3">
              {index > 0 ? <span aria-hidden="true">·</span> : null}
              {item}
            </span>
          ))}
        </div>
      </header>

      {/* ===== INTRO ===== */}
      <P>
        The project started with a dataset of 20,000 grayscale images, each
        containing a 6-character alphanumeric code that had been put through a
        kind of visual blender — blur, speckle noise, random dark patches
        obscuring parts of the letters, and characters that drifted
        unpredictably left or right. The task: predict the string. The metric:
        Character Error Rate (CER), which counts how many edits you&apos;d need
        to fix a prediction.
      </P>
      <P>Here&apos;s the path I took, and what I learned along the way.</P>

      {/* ===== WHAT MAKES THIS HARD ===== */}
      <H2>What makes this harder than it looks</H2>
      <P>
        Standard image classification gives you one label per image. Here, every
        image has <EM>six</EM> labels, and they&apos;re spatially distributed in
        ways that change from sample to sample. You can&apos;t just slap a CNN on
        top and call it a day.
      </P>
      <P>
        The first instinct is &ldquo;characters are fixed-length 6, so train a
        CNN with six classification heads — one per position.&rdquo; I considered
        it. The problem is that the brief explicitly lists{" "}
        <EM>irregular spacing and alignment</EM> as one of the distortions, which
        means characters don&apos;t sit in fixed positions. A multi-head approach
        implicitly learns &ldquo;what character lives at horizontal region k of
        the image&rdquo; — and that breaks the moment a character drifts left or
        right.
      </P>
      <P>So I needed something that could:</P>
      <OL>
        <li>Extract visual features from the image,</li>
        <li>Read those features left to right as a sequence,</li>
        <li>
          Figure out the alignment between sequence positions and characters{" "}
          <EM>without me labeling positions by hand</EM>.
        </li>
      </OL>
      <P>
        That last point is the magic ingredient. It&apos;s also exactly what{" "}
        <S>CTC loss</S> does.
      </P>

      {/* ===== ARCHITECTURE ===== */}
      <H2>The architecture</H2>
      <P>
        I went with{" "}
        <S>
          CRNN — a Convolutional Recurrent Neural Network trained with CTC loss
        </S>
        . It&apos;s the standard architecture for this kind of problem, and
        it&apos;s standard because it works.
      </P>
      <CaseFigure
        src="/case-studies/captcha-crnn/crnn-architecture.svg"
        alt="CRNN architecture: a CNN feature extractor, a bidirectional LSTM, and a CTC decoder"
        caption="The CRNN pipeline — a ResNet-18 CNN turns the image into feature stripes, a BiLSTM reads them as a sequence, and CTC aligns them to characters."
      />
      <P>The way to think about it:</P>
      <P>
        The <S>CNN</S> — a modified pretrained ResNet-18 — takes the 32×128 image
        and turns it into 32 vertical &ldquo;stripes,&rdquo; each summarized by a
        512-dimensional feature vector. By carefully tuning the strides in the
        deeper layers, I preserved the horizontal axis while collapsing the
        vertical one. So the CNN&apos;s output is naturally aligned with
        horizontal positions in the image — each stripe roughly corresponds to a
        vertical band where one or two characters might live.
      </P>
      <P>
        The <S>Bidirectional LSTM</S> then reads those 32 stripes in both
        directions, mixing context from neighbors into each position. This is
        what handles occluded characters: if part of a letter is hidden behind a
        dark patch, the LSTM uses the surrounding stripes to figure out
        what&apos;s missing.
      </P>
      <P>
        A <S>linear layer with log-softmax</S> produces, for each of the 32
        stripes, a probability distribution over 39 classes — 38 characters plus
        one special &ldquo;blank&rdquo; token.
      </P>
      <P>
        The blank is the key to CTC. At inference, you take the most likely class
        at each stripe, collapse consecutive duplicates so <Code>BBB</Code>{" "}
        becomes <Code>B</Code>, then remove the blanks. What&apos;s left is your
        predicted string. During training, CTC loss does the reverse — given a
        label like <Code>BU522X</Code>, it considers every possible way to
        stretch that label across the 32 stripes using repetitions and blanks,
        and rewards the model for assigning high total probability to all valid
        alignments. You never have to tell it which stripe predicts which
        character. It learns the alignment by itself.
      </P>
      <P>That&apos;s the whole insight. The rest is engineering.</P>

      {/* ===== HOW I BUILT IT ===== */}
      <H2>How I built it</H2>
      <P>
        I ran everything in a single Colab notebook on a free T4 GPU. The phases
        roughly looked like this:
      </P>
      <P>
        <S>Loading everything into RAM.</S> Twenty thousand grayscale images take
        about 400 MB. Reading PNG files from disk every batch is painfully slow;
        reading from a NumPy array is fast. This one decision cut epoch time by
        roughly 5×.
      </P>
      <P>
        <S>Augmentation, picked deliberately.</S> Each augmentation in the
        pipeline targets a specific distortion — random erasing for the occluded
        patches, affine transforms for shape deformation, Gaussian blur for blur,
        light noise for the speckled backgrounds. No horizontal flipping; that
        turns letters into nonsense.
      </P>
      <P>
        <S>Modifying a pretrained ResNet-18.</S> Three small changes: a 1-channel
        input convolution initialized by averaging the RGB weights (which keeps
        the useful edge detectors), modified strides in the last two stages to
        preserve horizontal resolution, and chopping off the final pooling and
        classification layers. Starting from pretrained weights saved me at least
        10 epochs of &ldquo;learning what edges look like.&rdquo;
      </P>
      <P>
        <S>A sanity check before the long run.</S> Initial CTC loss should be near{" "}
        <Code>log(39) ≈ 3.66</Code> and should drop visibly within 30 steps. If
        it doesn&apos;t, something&apos;s wired wrong — usually a mismatched blank
        index or broken input lengths. This 30-second check saves a lot of
        accidental overnight failures.
      </P>
      <P>
        <S>Training with mixed precision and checkpointing to Drive.</S> Colab
        disconnects. Drive doesn&apos;t. The model trained for about 20 epochs
        before hitting early stopping, with the best version saved to Drive after
        every improvement.
      </P>

      {/* ===== RESULTS ===== */}
      <H2>Results</H2>
      <CaseFigure
        src="/case-studies/captcha-crnn/crnn-results.png"
        alt="Training and validation loss and CER curves alongside sample predictions"
        caption="Loss and CER over training, with sample predictions on distorted inputs."
      />
      <P>
        The model landed at a validation CER in the low single digits, which on
        this kind of distortion is solid. Looking at where it went wrong, the
        errors clustered on visually ambiguous character pairs — <Code>0</Code>{" "}
        and <Code>O</Code>, <Code>1</Code> and <Code>I</Code>, sometimes{" "}
        <Code>5</Code> and <Code>S</Code>. Roughly the same cases where a human
        would hesitate.
      </P>

      {/* ===== WHAT I'D TRY NEXT ===== */}
      <H2>What I&apos;d try next</H2>
      <P>A few things I left on the table:</P>
      <UL>
        <li>
          <S>Beam search decoding</S> instead of greedy. Small but consistent CER
          reduction.
        </li>
        <li>
          <S>Targeted augmentation</S> for the character pairs the model confuses
          most.
        </li>
        <li>
          <S>A small ensemble</S> of two or three models trained with different
          seeds.
        </li>
        <li>
          <S>Synthetic data</S> — generating extra training images
          programmatically to boost rare characters.
        </li>
      </UL>
      <P>
        The bigger lesson, though, was simpler: picking the right architecture
        matters more than tuning the wrong one. CRNN with CTC isn&apos;t new or
        fancy. It&apos;s just <EM>appropriate</EM> for the structure of this
        problem — and that&apos;s usually what decides whether something works.
      </P>

      {/* ===== FOOTER ===== */}
      <footer className="mt-16 border-t border-white/10 pt-10">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Tools used
        </p>
        <p className="mt-4 text-base leading-8 text-white/65">
          PyTorch, torchvision, a modified ResNet-18, NumPy, Google Colab (T4 GPU).
        </p>

        <p className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-white/35">
          Links
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/85 backdrop-blur-sm transition-colors duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              {link.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}

export default CaptchaCRNNCaseStudy;
