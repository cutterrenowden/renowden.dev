import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoSwitcher } from "@/components/projects/demo-switcher";
import { Math } from "@/components/projects/math";
import { PROJECTS, projectShareCard } from "@/lib/projects";

const project = PROJECTS[0];

const metaDescription =
  "Sequential Bayesian inference of left-handed MLB pickoff tells from broadcast video.";

export const metadata: Metadata = {
  title: project.shortTitle,
  description: metaDescription,
  alternates: { canonical: `/projects/${project.slug}` },
  ...projectShareCard(project.shortTitle, metaDescription, `/projects/${project.slug}`),
};

export default function PickoffInferencePage() {
  return (
    <article className="mx-auto max-w-[1040px] px-6 pt-4 pb-24 md:px-10 md:pt-10 md:pb-36">
      <header className="mx-auto max-w-[680px]">
        <div className="text-center">
          <h1 className="text-[36px] font-medium leading-[1.15] tracking-tight text-ink md:text-[44px]">
            {project.shortTitle}
          </h1>
          <p className="mt-2.5 text-[18px] font-normal leading-[1.4] tracking-tight text-ink-muted md:text-[21px]">
            {project.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-ink-faint">
            <a
              href="/projects/pickoff-inference/report.pdf"
              target="_blank"
              rel="noreferrer"
              className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              PDF
            </a>
            <span aria-hidden>·</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </div>

        <p className="mt-8 text-[15.5px] leading-[1.75] text-ink-muted">
          Before a Major League Baseball game, batters will study the mechanics of the pitcher to help them know when to
          steal. Moreover, pitchers and their staff will review their film to see if they are tipping any information. In
          this study, I use a hierarchical Bayesian model with Markov Chain Monte Carlo (MCMC) to analyze the
          biomechanics of different left-handed starting pitchers to identify signals that show the pitcher&apos;s intent
          to pick off to first base before it is made obvious. This method and model allow both batters to identify
          tells, and pitchers to know what to correct. Across 658 clips from 30 different left-handed starters, the model
          reaches 0.84 ROC-AUC by 0.30 s (and 0.93 by 0.70 s) on the test set, showing that while certain biomechanical
          features can be used to predict pickoff moves before it is made obvious, the specific tell varies across
          individual pitchers.
        </p>
      </header>

      {/* Interactive top-3 pitcher demos */}
      <DemoSwitcher />

      {/* Section 1: Introduction */}
      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Introduction</h2>
          <p>
            Left-handed pitchers have a much more deceptive pickoff move to first base than right-handed pitchers since
            they face it directly and can throw without disengaging from the rubber. As a result, there are entire teams
            dedicated to analyzing pitchers&apos; film to identify tells that reveal the pitcher&apos;s intent. Because
            Major League Baseball (MLB) broadcasts use fixed cameras at each stadium, a natural question arises: is it
            possible to probabilistically detect left-handed pickoff intent directly from broadcast video before peak leg
            lift, and determine the specific biomechanical cues that leak the most information?
          </p>
          <p>
            Several factors make this question challenging. Pickoffs are rare (roughly 3.9% of plays with a runner on
            first base), so models must account for the likelihood imbalance of pickoffs versus normal pitches, and
            limited attempts per season combined with varied delivery mechanics make analyzing pitchers independently
            difficult. Lastly, the pitcher&apos;s intent is revealed sequentially before the delivery finishes. A
            hierarchical model addresses this data shortage and variability via a prior on pitcher-specific parameters,
            and posterior sampling allows us to update the pickoff probability as time progresses.
          </p>
          <p>
            In this analysis, I extract 7 body-scaled biomechanical features from broadcast video using{" "}
            <code className="rounded bg-paper-sunk px-1.5 py-0.5 text-[13px]">RTMPose</code> across 658 clips from 30
            left-handed starters in the 2026 MLB season, fit a hierarchical Gaussian Process (GP) model sampled via
            PyMC&apos;s NUTS, and evaluate predictions sequentially on the test set (achieving 0.84 ROC-AUC by 0.30 s
            and 0.93 by 0.70 s). I also measure how quickly the population prior adapts to new pitchers (0.69 to 0.92
            ROC-AUC after three pickoffs) and identify the most significant tells for each starter.
          </p>
        </section>

        {/* Section 2: Data and Pose Extraction Pipeline */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Data and Pose Extraction Pipeline</h2>
          <p>
            Plays were identified from the official MLB Stats API via the{" "}
            <code className="rounded bg-paper-sunk px-1.5 py-0.5 text-[13px]">MLB-StatsAPI</code> Python library across
            588 home games from the 2026 regular season for left-handed starting pitchers, giving 19,154 throws from the
            stretch with a runner on first base and 752 pickoff attempts. Pitchers were analyzed at their home stadium so
            that the center-field camera position and viewing angle were held fixed for each pitcher. Video clips were
            downloaded from Baseball Savant&apos;s{" "}
            <code className="rounded bg-paper-sunk px-1.5 py-0.5 text-[13px]">sporty-videos</code> endpoint, queried by
            play ID.
          </p>
          <p>
            For each clip, I use <code className="rounded bg-paper-sunk px-1.5 py-0.5 text-[13px]">YOLOX-m</code>, a
            small object-detection model, to get the bounding box of the pitcher. Then, I use{" "}
            <code className="rounded bg-paper-sunk px-1.5 py-0.5 text-[13px]">RTMPose-x</code> to extract 26 body and
            foot locations per frame. I find the start of the pitcher&apos;s motion by finding the sudden acceleration
            of the pitcher&apos;s lead leg, then walking backwards until the pitcher is in a stable set position,
            normalizing the start of motion to <Math tex="t = 0" />. Moreover, I normalize coordinates by torso length,
            anchor them to the set position, and resample onto 22 frames (
            <Math tex="t = 0.00\text{--}0.70\text{ s}" /> at 30 Hz) to get seven features: lead knee lift, hip width,
            shoulder width, lead foot angle, back foot angle, lead ankle drift, and head turn.
          </p>
          <p>
            I cleaned the data by removing clips where the pitcher does not come set, where the broadcast starts
            mid-motion or cuts away too early, or where the skeleton extraction has poor confidence. This resulted in 658
            clips with 280 pickoffs and 378 pitches across the 30 pitchers.
          </p>

          <figure className="pt-2">
            <div className="overflow-hidden border border-rule bg-white p-3 md:p-4">
              <Image
                src="/projects/pickoff-inference/fig_pipeline.png"
                alt="Left: Skeleton extraction. Right: Quality control breakdown."
                width={1663}
                height={782}
                priority
                unoptimized
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              Left: Skeleton extraction. Right: Quality control breakdown.
            </figcaption>
          </figure>
        </section>

        {/* Section 3: Hierarchical Generative Model */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Hierarchical Generative Model</h2>
          <p>
            Prior to the pitcher moving (i.e. <Math tex="t < 0" />), the likelihood of a pickoff is a function of the
            state of the game, namely number of disengagements, the count, and the pitcher&apos;s pickoff tendencies. I
            model the pre-motion probability <Math tex="\pi_n" /> via a hierarchical logistic regression with a league
            baseline <Math tex="a_0" /> and pitcher-specific deviations{" "}
            <Math tex="a_j \sim \mathcal{N}(a_0, \sigma_a^2)" />:
          </p>

          <Math
            display
            tex="\pi_n = \sigma\!\Bigl(a_{j(n)} + b_1\,\mathbb{I}(d_n = 1) + b_2\,\mathbb{I}(d_n \ge 2) + b_{\text{b}}(\text{balls}_n - 1) + b_{\text{s}}(\text{strikes}_n - 1)\Bigr)"
          />

          <p>
            where <Math tex="\sigma(\cdot)" /> is the sigmoid function, <Math tex="d_n" /> is the number of prior
            disengagements in the plate appearance, <Math tex="\mathbb{I}(\cdot)" /> is the indicator function, and{" "}
            <Math tex="a_j \in \mathbb{R}" /> is a learned scalar intercept that pulls odds toward the league baseline{" "}
            <Math tex="a_0" /> for pitchers with low sample size.
          </p>
          <p>
            Next, for clip <Math tex="n" /> of pitcher <Math tex="j(n)" /> with outcome{" "}
            <Math tex="y_n \in \{0, 1\}" /> corresponding to pitch (0) and pickoff (1), let{" "}
            <Math tex="X_n \in \mathbb{R}^{T \times D}" /> be the trajectory of biomechanical features over time, with{" "}
            <Math tex="T = 22" /> frames and <Math tex="D = 7" /> features. I model each pitcher&apos;s mean trajectory
            as a weighted sum of <Math tex="K = 6" /> smooth basis functions{" "}
            <Math tex="\Phi \in \mathbb{R}^{T \times K}" /> (following de Boor, 1978), reducing 22 frames to a regression
            on 6 weights:
          </p>

          <Math
            display
            tex="w_{j,d} \sim \mathcal{N}(\mu_{w,d},\, \sigma_{w,d}^2 I_K), \qquad \delta_{j,d} \sim \mathcal{N}(\mu_{\delta,d},\, \sigma_{\delta,d}^2 I_K)"
          />

          <p>
            where <Math tex="w_{j,d} \in \mathbb{R}^K" /> are pitcher <Math tex="j" />
            &apos;s normal pitch weights for feature <Math tex="d" /> and <Math tex="\delta_{j,d} \in \mathbb{R}^K" />{" "}
            is the pickoff shift added when <Math tex="y_n = 1" />. Put together, the mean trajectory for clip{" "}
            <Math tex="n" /> is
          </p>

          <Math display tex="\mu_n = \Phi \cdot \bigl(w_{j(n)} + y_n \delta_{j(n)}\bigr)" />

          <p>
            with learned between-pitcher variances <Math tex="\sigma_{w,d}^2" /> and <Math tex="\sigma_{\delta,d}^2" />.
            This allows the regression to learn the mean trajectory for both pitches and pickoffs.
          </p>
          <p>
            Since certain joints move together, counting each frame and feature as independent data points would cause
            double-counting of correlated motions, resulting in overestimated confidence. Therefore, I split the{" "}
            <Math tex="22 \times 7" /> trajectory matrix into two sub-matrix blocks: block <Math tex="B" /> (
            <Math tex="22 \times 5" />) for the five body and head features, and block <Math tex="F" /> (
            <Math tex="22 \times 2" />) for the two foot angles, since I expected the foot angles to exhibit different
            temporal noise patterns than the body and head. Combining them gives a block-diagonal covariance matrix where
            each part <Math tex="b \in \{B, F\}" /> can learn its own GP covariance matrix{" "}
            <Math tex="\Sigma_{\text{time},b} \otimes \Sigma_{\text{feat},b}" />:
          </p>

          <Math
            display
            tex="\Sigma_{\text{time},b}(t, t') = \gamma_b^2 (\Phi \Phi^\top)_{t,t'} + \rho_b^{|t - t'|}"
          />

          <p>
            Here, <Math tex="\gamma_b^2 (\Phi \Phi^\top)_{t,t'}" /> captures smooth clip-to-clip shape variation and{" "}
            <Math tex="\rho_b^{|t - t'|}" /> makes frames close in time correlated. Separately,{" "}
            <Math tex="\Sigma_{\text{feat},b}" /> is a learned <Math tex="5 \times 5" /> or <Math tex="2 \times 2" />{" "}
            covariance matrix capturing how different joints move together.
          </p>
          <p>
            However, when a runner is on first base, some pitchers tend to use slightly modified trajectories, one such
            example being a slide-step throw. Therefore, I model each clip as a mixture model of a standard delivery and
            a quick delivery so that the model can learn trajectories for two different types of pitches home, with the
            quick delivery being limited to having a strictly lower mid-delivery maximum knee lift:
          </p>

          <Math
            display
            tex="p(X_n \mid y_n) = \bigl(1 - \theta_{j(n),y_n}\bigr)\,\mathcal{N}\!\bigl(X_n;\,\mu_n,\,\Sigma\bigr) + \theta_{j(n),y_n}\,\mathcal{N}\!\bigl(X_n;\,\mu_n + \Phi\psi_{y_n},\,\Sigma\bigr)"
          />

          <p>I then softly match each clip to the mode that fits it best when analyzing:</p>

          <Math
            display
            tex="r_n = P(z_n = \text{quick} \mid X_n, y_n) = \frac{\theta_{j(n),y_n}\,\mathcal{N}\!\bigl(X_n;\,\mu_n + \Phi\psi_{y_n},\,\Sigma\bigr)}{\bigl(1 - \theta_{j(n),y_n}\bigr)\,\mathcal{N}\!\bigl(X_n;\,\mu_n,\,\Sigma\bigr) + \theta_{j(n),y_n}\,\mathcal{N}\!\bigl(X_n;\,\mu_n + \Phi\psi_{y_n},\,\Sigma\bigr)}"
          />
          <p>
            Finally, I did inference on the posterior via a Monte Carlo sampling algorithm implemented using PyMC&apos;s
            No-U-Turn Sampler. When analyzing a new clip <Math tex="n" /> at frame <Math tex="t" />, I evaluate how well
            the observed motion matches the pitcher&apos;s pickoff motion distribution versus their pitch motion
            distribution across the posterior samples, and average them to get the frame-by-frame likelihoods. Then, I
            used Bayes&apos; rule with the prior probability <Math tex="\pi_n" /> to get the posterior probability{" "}
            <Math tex="\hat{p}_n(t)" />:
          </p>

          <Math
            display
            tex="\hat{p}_n(t) = \frac{\pi_n\, p(X_{n,1:t} \mid \text{pickoff})}{\pi_n\, p(X_{n,1:t} \mid \text{pickoff}) + (1 - \pi_n)\, p(X_{n,1:t} \mid \text{pitch})}"
          />

          <p>
            Moreover, since the league-wide prior on weights and pickoff likelihoods are Gaussian, I use Gaussian
            conjugacy to smoothly update a pitcher not seen during training from the league-wide prior to their
            pitcher-specific posterior without having to resample.
          </p>
        </section>
      </div>

      {/* Breakout Figure 2: Sequential AUC + Unseen-Pitcher Conjugacy */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/pickoff-inference/fig_curves.png"
            alt="(a) Sequential detection vs. strongest single feature. (b) Adaptation to unseen pitchers."
            width={3060}
            height={1005}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          (a) Sequential ROC-AUC on held-out test clips vs. strongest single feature. (b) Unseen-pitcher adaptation via
          Gaussian conjugacy.
        </figcaption>
      </figure>

      {/* Section 4: Results */}
      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Results</h2>
          <p>
            On the test clips, analyzing the prior gives 0.68 ROC-AUC at <Math tex="t = 0\text{ s}" /> (from game context
            alone). However, AUC rises quickly once the pitcher starts moving (<Math tex="t > 0" />), reaching 0.83 by
            0.20 s, 0.84 by 0.30 s, and 0.93 by 0.70 s. Since 0.30 s is still before peak leg lift (before the move
            becomes obvious to a runner), this shows that the model detects pickoff intent early. On unseen pitchers,
            Gaussian conjugacy raises ROC-AUC at 0.70 s from 0.69 to 0.92 after seeing three pickoffs.
          </p>
        </section>
      </div>

      {/* Breakout Figure 3: Pitcher Tells, Variance Decomposition, Detmers */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/pickoff-inference/fig_results.png"
            alt="(a) Starter tells before peak. (b) Posterior variance breakdown. (c) David Peterson lead knee lift and predicted pickoff odds on the test set."
            width={3540}
            height={840}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          (a) Starter tells before peak. (b) Posterior variance breakdown. (c) David Peterson&apos;s lead knee lift and
          predicted pickoff odds on the test set.
        </figcaption>
      </figure>

      {/* Remaining Results + Related Work + Limitations */}
      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <p>
            Moreover, the model can show which features give the most information about pickoff intent. The variance
            decomposition shows that pitcher-specific pickoff tells account for 33% of lead knee lift variation, 32% of
            shoulder width, and 16% of lead ankle position, whereas back foot angle (97%) and head turn (79%) are mainly
            a result of frame-to-frame noise. Across the 28 left-handed starters with at least 5 pickoffs analyzed at{" "}
            <Math tex="t = 0.33\text{ s}" />, several pitchers have strong, specific tells: MacKenzie Gore (1.00 AUC;
            early shoulder rotation and 0.35 torso-lengths of ankle drift), Shane McClanahan (1.00; lead ankle drift and{" "}
            <Math tex="29.2^\circ" /> lead foot opening), Reid Detmers (0.99; lead foot opens <Math tex="32.6^\circ" />{" "}
            further toward first base), Andrew Abbott (0.96; lead knee lifts 0.15 torso-lengths lower), Framber Valdez
            (0.95; lead ankle shifts 0.34 torso-lengths closer to first with an earlier head turn at 0.20 s), and David
            Peterson (whose low step-off pickoffs drive test-set odds to 89–98% by 0.33 s), contrasting with deceptive
            starters like Matthew Boyd (0.66) and Jeffrey Springs (0.65) where the model is more uncertain.
          </p>
          <p>
            Therefore, pitching staff can use the model to identify which pitchers are tipping their move early and
            which features are giving them away, and hitting coaches can teach their players to identify these tells to
            help them steal bases.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Related Work</h2>
          <p>
            Early studies of left-handed pickoff moves were done in a laboratory setting using motion tracking on a
            handful of pitchers, finding that upper-torso rotation and velocities differ between pickoffs and pitches
            home (Fortenbaugh &amp; Butcher-Mokha, 2004, 2006). However, this was limited, as it was done in a contrived
            setting. More recently, Bright et al. (2026) applied broadcast video pose estimation to pitch tipping,
            identifying joint tells across MLB deliveries. This work extends their framework from pitch tipping to
            pickoff tipping for left-handed pitchers, using a hierarchical Bayesian model (Gelman et al., 2013).
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Limitations and Future Work</h2>
          <p>
            Further work would involve finding more camera angles, since attempting to estimate 3D position from a 2D
            camera frame introduces uncertainty and potentially inaccurate information. Moreover, I would extend the
            results to include right-handed pitchers, looking for tells that are different from left-handed pitchers
            since their pickoff move is much different. Moreover, since pickoffs are rare, the amount of data is small.
            Given more time, I would attempt to extend the model by looking at multiple seasons of data to get a better
            estimate of the pitcher-specific parameters.
          </p>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8 text-[13px]">
          <Link
            href="/projects"
            className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
          >
            ← Projects
          </Link>
          <div className="flex items-center gap-5 text-ink-muted">
            <a
              href="/projects/pickoff-inference/report.pdf"
              target="_blank"
              rel="noreferrer"
              className="link-rule transition-colors duration-300 hover:text-ink"
            >
              PDF
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule transition-colors duration-300 hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
