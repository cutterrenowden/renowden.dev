import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Math } from "@/components/projects/math";
import { PROJECTS, projectShareCard } from "@/lib/projects";

const project = PROJECTS.find((p) => p.slug === "carl")!;

const metaDescription =
  "Studying whether reinforcement learning agents independently learn comparative advantage, specialization, and trade under varying levels of competition.";

export const metadata: Metadata = {
  title: project.shortTitle,
  description: metaDescription,
  alternates: { canonical: `/projects/${project.slug}` },
  ...projectShareCard(project.shortTitle, metaDescription, `/projects/${project.slug}`),
};

export default function CarlPage() {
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
              href={project.paperUrl}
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
      </header>

      <div className="mx-auto mt-12 max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        {/* Section 1: Problem Statement */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Problem Statement</h2>
          <p>
            In economics, there is an idea of comparative advantage (1) that says two producers can experience
            mutualistic gain by specializing in one thing and trading for the other. We were curious whether agents
            trained via reinforcement learning could independently learn the same principles without being guided. In
            our game, agents are trained to build homes that require both wood and stone. In our toy environment, one
            agent gathers wood twice as fast as stone, and the other gathers stone twice as fast as wood. Intuition says
            that both agents should trade, but the agents are trained to maximize their own rewards.
          </p>
          <p>
            We also make the agents compete by introducing a parameter <Math tex="\lambda" /> that lowers each
            agent&apos;s reward by <Math tex="\lambda" /> for every house its partner builds. We can calculate the value
            of <Math tex="\lambda" /> at which each kind of trade stops being worth it, which lets us see whether the
            agents act optimally.
          </p>
        </section>

        {/* Section 2: Data Used */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Data Used</h2>
          <p>
            No external data was used in the project. All data was from our NumPy simulation. Each episode of the game
            lasts 40 steps, and each training run uses 500,000 environment steps (12,500 episodes), and every setting is
            trained with 5 seeds. Each policy is evaluated on the same 1,000 fixed-seed episodes. We ran 1,005 training
            runs: 765 for the main experiments and 240 for an extension.
          </p>
        </section>

        {/* Section 3: Methods and Approach */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Methods and Approach</h2>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Game</h3>
          <p>
            Each step, an agent makes three choices at once: it picks a resource to gather and acquire immediately, may
            propose an offer to the other agent (for example, 3 wood for 2 stone) that its partner can accept on the
            next step, and responds to an outstanding offer (accept or decline). Houses are built automatically when
            resources are satisfied. As mentioned, one agent has a comparative advantage in wood, gathering 2 wood per
            step or 1 stone per step, and the other agent harvests either 2 stone or 1 wood per step. An agent&apos;s
            reward is <Math tex="r_i = \Delta h_i - \lambda \Delta h_j" />, where <Math tex="\Delta h" /> counts houses
            built that step. With <Math tex="\lambda < 0" /> each agent benefits from its partner building homes, with{" "}
            <Math tex="\lambda = 0" /> the agents act in their own best interest irrespective of the other, and with{" "}
            <Math tex="\lambda = 1" /> each agent values the number of extra homes built compared to the other. We
            restricted <Math tex="\lambda" /> to be in the range of <Math tex="[-1, 1]" />, inclusive.
          </p>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Metric</h3>
          <p>
            Efficiency is measured as the number of houses built divided by 80, which is the maximum number of homes
            built assuming total cooperation. As a baseline, we also compute autarky, which is what happens when the
            agents never trade and each one has to build every house by itself. The best an agent can do alone is split
            its time so it ends up with equal amounts of wood and stone. For the wood specialist, that means gathering
            wood about a third of the time and stone the rest. This gives 26 houses each, or 52 total, for an efficiency
            of 0.65. An agent that picks random valid actions does slightly worse, at 0.63. Therefore, an observed
            efficiency above 0.65 signals that the agents are benefiting from trade.
          </p>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Theory</h3>
          <p>
            For the wood specialist, one wood costs half a step and one stone costs a whole step. For the stone
            specialist, one stone costs half a step and one wood costs a whole step. Assume the wood specialist gives 1
            wood for <Math tex="p" /> stone. The wood specialist gives up half a step of work and gets back stone that
            would have taken <Math tex="p" /> steps, so it saves <Math tex="p - \tfrac{1}{2}" /> steps. The stone
            specialist gets a wood that would have cost it a full step and gives up <Math tex="p" /> stone that took it{" "}
            <Math tex="\tfrac{p}{2}" /> steps, so it saves <Math tex="1 - \tfrac{p}{2}" /> steps. With{" "}
            <Math tex="\lambda = 0" />, any value between <Math tex="\tfrac{1}{2}" /> and 2 is advantageous for the
            agents. However, as <Math tex="\lambda" /> increases, the range of beneficial trades gets smaller. Since an
            agent now loses <Math tex="\lambda" /> for every bit of progress its partner makes, it only wants a trade if
            its own saving is bigger than <Math tex="\lambda" /> times its partner&apos;s saving. For example, at 3:2 (
            <Math tex="p = \tfrac{3}{2}" />) the wood specialist saves 1 step but the stone specialist saves only{" "}
            <Math tex="\tfrac{1}{4}" />, so the stone specialist refuses once <Math tex="\lambda" /> passes the cutoff{" "}
            <Math tex="\lambda^* = 0.25" />. The same calculation gives <Math tex="\lambda^* = 0.50" /> for 5:4 and{" "}
            <Math tex="\lambda^* = 1" /> for 1:1.
          </p>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Learners</h3>
          <p>
            We investigate and compare PPO (2), REINFORCE with a learned baseline (3), and Double DQN (4). Each agent
            trains their own model. Therefore, the other agent&apos;s actions are part of the randomly changing
            environment in the perspective of each agent. The multi-layer perceptron (MLP) and hyperparameters used for
            training were held fixed.
          </p>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Experiments</h3>
          <p>
            We investigated a total of five different experiments. Remember that the agents had three distinct options:
            harvest, propose a trade, or respond to a trade, and at each time step, they always harvest and could also
            do either or both of the other two.
          </p>
          <p>
            In the first experiment, we limited the trade proposals to be either 1-for-1 or 3-for-2. This means that
            each agent could only propose a trade at these ratios (they could not propose 5 wood for 3 stone, for
            instance). We trained the 3 aforementioned reinforcement learning paradigms on varying levels of the
            competition-inducing parameter <Math tex="\lambda" />.
          </p>
          <p>
            In the second experiment, we had a total of 3 different trade-proposal ratios, namely 3:2, 5:4, and 1:1. In
            each game in the second experiment, only one of these ratios would be made available, and we trained the PPO
            paradigm on these single-ratio scenarios.
          </p>
          <p>
            In the third experiment, we ran variations where neither agent had a comparative advantage, resulting in
            trade being beneficial for neither agent; variations where both agents are controlled by a single neural
            network, with each agent&apos;s harvesting role changing randomly, letting us see whether trade is only a
            result of the two agents learning by themselves; and a variation where there are two wood-specializing
            agents and one stone-specializing agent, for a total of three agents.
          </p>
          <p>
            In the fourth experiment, we remove restrictions on the trade proposal ratios, allowing proposals to be in
            the format of <Math tex="x" /> wood for <Math tex="y" /> stone, where{" "}
            <Math tex="x, y \in \{1, \dots, 5\}" />.
          </p>
          <p>
            In the fifth experiment, the agents do not know which resource they are better at harvesting. Moreover,
            droughts cause some harvest actions to give no resources.
          </p>
        </section>

        {/* Section 4: Results and Conclusion (part 1) */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Results and Conclusion</h2>
          <p>
            We plotted the efficiency as defined above as a function of the competition parameter{" "}
            <Math tex="\lambda" /> and the number of trades per episode as a function of <Math tex="\lambda" /> (Figure
            1). As one can see, the agents learned optimal trade in the negative <Math tex="\lambda" /> cases when
            agents are rewarded proportional to the total sum of all houses built by both agents. At{" "}
            <Math tex="\lambda = 0" />, PPO and REINFORCE had a perfect efficiency of <Math tex="1.00" />, with Double
            DQN just barely behind at <Math tex="0.96" />. PPO was also the quickest algorithm, requiring just 120,000
            steps. When <Math tex="\lambda" /> was increased above zero, causing an agent to be negatively rewarded if
            the other agent built a house, efficiency remained high for all three paradigms. However, when{" "}
            <Math tex="\lambda" /> increased to <Math tex="0.85" />, Double DQN efficiency dropped fairly quickly to an
            efficiency of <Math tex="0.88" />, whereas PPO stayed at <Math tex="1.00" /> and was still at{" "}
            <Math tex="0.97" /> at <Math tex="\lambda = 0.95" />. At <Math tex="\lambda = 1" />, where each agent is
            most competitive and is rewarded solely based on the number of additional houses built compared to the other
            agent, the algorithms converged on the theoretical result of an efficiency around <Math tex="0.65" />.
          </p>
        </section>
      </div>

      {/* Breakout Figure 1: Open menu */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/carl/fig_open_market.png"
            alt="Open menu: efficiency (a) and completed trades per episode (b) as competition lambda grows for PPO, REINFORCE, and Double DQN."
            width={1582}
            height={515}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">Figure 1.</span> Open menu: (a) efficiency and (b) completed trades
          per episode as competition <Math tex="\lambda" /> grows. Lines are medians over 5 seeds and shading is the
          interquartile range. Ticks on the right mark the cooperative maximum (1.00) and autarky (0.65).
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <p>
            We also looked at which trade ratios the agents settled on using. In the first experiment, when{" "}
            <Math tex="\lambda \le 0" />, many of the runs used the 3:2 ratio, which splits the 80 houses unevenly, with
            one agent building 48 houses and the other building 32. Even though this is unfair, the agent on the losing
            end still builds more than the 26 houses it would build on its own, so the trade is still worth accepting.
            However, once <Math tex="\lambda" /> increases to <Math tex="0.25" />, which is the theoretical cutoff for
            the 3:2 ratio that we calculated previously, the losing agent stops accepting these unfair trades, causing
            each run to regress to a fair 1:1 proposal ratio. In the second experiment, since we prohibit all but one
            ratio in each run, we can clearly see that trading collapsed between <Math tex="\lambda = 0.15" /> and{" "}
            <Math tex="\lambda = 0.20" /> for the 3:2 ratio (predicted <Math tex="0.25" />
            ), between <Math tex="0.35" /> and <Math tex="0.45" /> for 5:4 (predicted <Math tex="0.50" />
            ), and between <Math tex="0.95" /> and <Math tex="1.00" /> for 1:1 (predicted <Math tex="1.00" />) (Figure
            2). While close, these experimental cutoff values are slightly below the theoretical cutoff. We hypothesize
            that, slightly below the cutoff, the value of the trade is so low that the reinforcement algorithm does not
            learn to partake in it.
          </p>
        </section>
      </div>

      {/* Breakout Figure 2: Single-price menus */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/carl/fig_staircase.png"
            alt="Single-price menus (PPO): trades per episode (a) and efficiency (b) against competition lambda for 3:2, 5:4, and 1:1 menus."
            width={1581}
            height={515}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">Figure 2.</span> Single-price menus (PPO): (a) trades per episode and
          (b) efficiency against <Math tex="\lambda" />. Triangles on the x-axis mark the predicted cutoff{" "}
          <Math tex="\lambda^*" /> for each price. Medians over 5 seeds, with interquartile range shaded.
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <p>
            In the third experiment, each variation behaved the way we expected. When neither agent had a comparative
            advantage, the agents still traded about 8 times per episode on average, but they built the same number of
            houses as they would on their own, meaning these trades provided no benefit. When both agents were
            controlled by a single network, PPO and REINFORCE performed about the same as before, while Double DQN did
            slightly better (<Math tex="0.99" /> compared to <Math tex="0.96" /> mean efficiency at{" "}
            <Math tex="\lambda = 0" />, and <Math tex="0.93" /> compared to <Math tex="0.89" /> at{" "}
            <Math tex="\lambda = 0.85" />
            ). This shows that trade is not only a result of the two agents learning by themselves. In the three-agent
            game, the stone-specializing agent mostly traded with just one of the two wood-specializing agents. On
            average, the stone agent built between 40 and 42 houses, its trading partner built between 34 and 36, and
            the wood agent that was left out built between 28 and 31. Unlike in the two-agent game, trading survived
            even at <Math tex="\lambda = 1" />, since the two agents trading with each other both get ahead of the third
            agent. We also paired agents with partners from different training runs that they had never played with
            before, resulting in pairs still reaching average efficiency between <Math tex="0.84" /> and{" "}
            <Math tex="0.90" />, except for REINFORCE agents vs. REINFORCE agents that achieved <Math tex="0.74" /> mean
            efficiency. While we are not sure for certain, one possible hypothesis is that agents from different runs
            learned 3:2 trades that favor different sides. For example, a stone agent might learn to only offer 2 stone
            for 3 wood, while a wood agent from a different run might learn to only offer 2 wood for 3 stone, so neither
            agent accepts the other&apos;s offer. In the fourth experiment where any trade ratio is allowed, we compared
            a regular PPO, which has to learn a separate score for each action, to a factored PPO, which scores each
            part of an action separately and sums these scores (5). From our testing, factored PPO reached an efficiency
            of <Math tex="0.99" /> at <Math tex="\lambda = 0" /> while regular PPO reached <Math tex="0.87" />, but
            neither of these have a clear advantage across all <Math tex="\lambda" /> values. Moreover, almost all of
            factored PPO&apos;s trades were at ratios that benefit both agents, instead of one-sided trades. Finally, in
            the fifth and last experiment where the agents do not know their own role, an agent with memory (a recurrent
            network) was better at keeping track of which resource it is better at harvesting, which makes sense since
            memory lets the agent remember clues from earlier steps.
          </p>
          <p>
            In conclusion, agents trained individually using different reinforcement learning methods learned to
            collaborate when the environment allowed for it, mimicking rational entities. When competition was
            introduced by increasing the <Math tex="\lambda" /> in the reward function, the agents stopped collaborating
            and trading at values similar to what we predicted.
          </p>
        </section>

        {/* References */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">References</h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-[13.5px] leading-[1.65] text-ink-muted">
            <li>
              Ricardo, David. <em>On the Principles of Political Economy, and Taxation</em>. John Murray, London, 1817.
            </li>
            <li>
              Schulman, John, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. &ldquo;Proximal policy
              optimization algorithms.&rdquo; <em>arXiv preprint arXiv:1707.06347</em>, 2017.
            </li>
            <li>
              Williams, Ronald J. &ldquo;Simple statistical gradient-following algorithms for connectionist
              reinforcement learning.&rdquo; <em>Machine Learning</em>, 8(3–4):229–256, 1992.
            </li>
            <li>
              Van Hasselt, Hado, Arthur Guez, and David Silver. &ldquo;Deep reinforcement learning with double
              Q-learning.&rdquo; In <em>Proc. AAAI Conf. on Artificial Intelligence</em>, vol. 30, 2016.
            </li>
            <li>
              Tavakoli, Arash, Fabio Pardo, and Petar Kormushev. &ldquo;Action branching architectures for deep
              reinforcement learning.&rdquo; In <em>Proc. AAAI Conf. on Artificial Intelligence</em>, vol. 32, 2018.
            </li>
          </ol>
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
              href={project.paperUrl}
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
