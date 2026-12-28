import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Math } from "@/components/projects/math";
import { PROJECTS, projectShareCard } from "@/lib/projects";

const project = PROJECTS.find((p) => p.slug === "sn-2023jvj")!;

const metaDescription =
  "Photometric analysis of Type Ia Supernova 2023jvj published in the Journal of Emerging Investigators.";

export const metadata: Metadata = {
  title: project.shortTitle,
  description: metaDescription,
  alternates: { canonical: `/projects/${project.slug}` },
  ...projectShareCard(project.shortTitle, metaDescription, `/projects/${project.slug}`),
};

const OBSERVATIONS = [
  { date: "07/06/23", telescope: "12-inch", filters: [{ filter: "Sloan-r", exposure: "15 × 60" }] },
  {
    date: "07/13/23",
    telescope: "T17",
    filters: [
      { filter: "Sloan-g", exposure: "15 × 120" },
      { filter: "Sloan-r", exposure: "15 × 120" },
    ],
  },
  {
    date: "07/18/23",
    telescope: "T17",
    filters: [
      { filter: "Sloan-g", exposure: "15 × 120" },
      { filter: "Sloan-r", exposure: "15 × 120" },
    ],
  },
  {
    date: "07/19/23",
    telescope: "T11",
    filters: [
      { filter: "Sloan-g", exposure: "3 × 120" },
      { filter: "Sloan-r", exposure: "6 × 120" },
    ],
  },
  {
    date: "07/22/23",
    telescope: "12-inch",
    filters: [
      { filter: "Sloan-g", exposure: "5 × 60" },
      { filter: "Sloan-r", exposure: "9 × 60" },
    ],
  },
  {
    date: "07/25/23",
    telescope: "T17",
    filters: [
      { filter: "Sloan-g", exposure: "15 × 60" },
      { filter: "Sloan-r", exposure: "15 × 60" },
    ],
  },
  {
    date: "07/26/23",
    telescope: "16-inch",
    filters: [
      { filter: "Sloan-g", exposure: "11 × 45" },
      { filter: "Sloan-r", exposure: "7 × 45" },
    ],
  },
];

const COEFFICIENTS = [
  { date: "07/06/23", tvr: "N/A", cvr: "N/A", tv: "N/A", cv: "N/A" },
  { date: "07/13/23", tvr: "0.861", cvr: "0.082", tv: "−0.201", cv: "27.066" },
  { date: "07/18/23", tvr: "0.927", cvr: "−0.037", tv: "0.138", cv: "26.474" },
  { date: "07/19/23", tvr: "0.469", cvr: "0.691", tv: "−0.325", cv: "26.858" },
  { date: "07/22/23", tvr: "−0.035", cvr: "0.620", tv: "2.260", cv: "24.123" },
  { date: "07/25/23", tvr: "0.663", cvr: "0.206", tv: "−0.526", cv: "27.047" },
  { date: "07/26/23", tvr: "0.818", cvr: "0.340", tv: "−0.327", cv: "26.910" },
];

export default function Supernova2023jvjPage() {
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

          <p className="mt-4 text-[13px] leading-relaxed text-ink-faint">
            Cutter Renowden*, Nikki Wu*, Angel Hu†, Emily Wu†, Michael Faison, Michael Warrener
            <br />
            Journal of Emerging Investigators, Vol. 7, No. 1 · September 3, 2024
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-ink-faint">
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
              href={project.doiUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              DOI
            </a>
          </div>
        </div>

        <p className="mt-8 text-[15.5px] leading-[1.75] text-ink-muted">
          The study of supernovae — large explosions at the end of a star&apos;s life that release immense energy and
          various elements into space — is important in the fields of stellar evolution and the expansion of the
          universe. In the large cosmological time scale, supernovae allow for a short glimpse into the universe&apos;s
          evolution. Upon the discovery of Supernova (SN) 2023jvj, located in an anonymous galaxy in the Boötes
          constellation, our team launched an investigation to further knowledge of transient objects and their role in
          the cosmos. In this study, we conducted a photometric analysis of SN 2023jvj to determine its type and
          distance. We hypothesized SN 2023jvj would be a Type Ia supernova based on reports that there were no hydrogen
          spectral lines. We observed SN 2023jvj and collected photometric data over four weeks using the 12-inch Meade
          Schmidt Cassegrain Telescope (SCT) and 16-inch Ritchey-Chretien Telescope (RCT) at the Leitner Family
          Observatory and Planetarium (LFOP). Images were additionally collected remotely from Australia and Utah via
          the iTelescope Network. Using this data, standard Sloan green and Sloan red magnitudes were found through
          color calibration and used to generate a light curve (a plot of supernova brightness over time). SN 2023jvj
          was then determined to be a Type Ia supernova — a standard candle — with a distance modulus of 35.36.
          Therefore, SN 2023jvj is approximately <Math tex="1.246 \times 10^8" /> parsecs away from Earth. Our findings
          have a broader impact on how astronomers analyze the relationship between the brightness and distance of
          transient objects in the ever-expanding universe.
        </p>
      </header>

      {/* Section 1: Introduction & Section 2: Results (part 1) */}
      <div className="mx-auto mt-12 max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Introduction</h2>
          <p>
            A supernova is a stellar explosion that occurs at the end of the life of a white dwarf or massive star,
            releasing the majority of a star&apos;s mass. There are two main types of supernovae. Type Ia occurs when a
            white dwarf&apos;s mass exceeds the Chandrasekhar limit of 1.4 Solar Masses, the point at which a star
            collapses and implodes under its own weight, with no hydrogen lines in its spectra (1). As standard candles,
            they are useful in determining their distance from Earth based on apparent magnitude. Type IIp occurs when a
            star exhausts its hydrogen core, stopping helium fusion, and emitting hydrogen lines in its spectra (2). Due
            to this, pressure decreases, allowing gravity to overpower and force the star to collapse, forming a
            supernova.
          </p>
          <p>
            The study of supernovae allows us to better understand stellar evolution and the interactions between
            different stellar bodies, therefore providing insight into the expansion of the universe as a whole (3). The
            study of supernovae helps with scientists&apos; understanding of the evolution of stars as they implode and
            how they create other deep space objects such as black holes. They offer insight into the origins of the
            universe; as different elements are released from each supernova, they disperse throughout space to form
            planets and life. The short life of a supernova, however, can pose challenges in its research. On the event
            of poor weather, researchers could miss key details that occur during such rare events. Thus, it&apos;s
            important for astronomers to continue the study of supernovae (4).
          </p>
          <p>
            Supernova (SN) 2023jvj was discovered on June 2, 2023 by the Zwicky Transient Facility and is located in an
            anonymous galaxy in the Boötes constellation (Figure 1).
          </p>

          <figure className="pt-2">
            <div className="overflow-hidden border border-rule bg-white p-3 md:p-4">
              <Image
                src="/projects/sn-2023jvj/fig1_ccd.png"
                alt="A Charge-Coupled Device (CCD) image of SN 2023jvj taken on the T17 telescope at Siding Springs Observatory on July 13, 2023, with the supernova marked by a horizontal and vertical line."
                width={1361}
                height={955}
                priority
                unoptimized
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Figure 1.</span> A Charge-Coupled Device (CCD) image of SN
              2023jvj taken on the T17 telescope at Siding Springs Observatory through the iTelescope Network on July
              13, 2023. The supernova is marked with a horizontal and vertical line and is located in an anonymous host
              galaxy.
            </figcaption>
          </figure>

          <p>
            We sought to analyze SN 2023jvj using aperture photometry, the process of summing each pixel&apos;s
            brightness value in a radius centered on an object and then subtracting the average pixel brightness of the
            surrounding night sky (5). For this analysis, we took images at the Leitner Family Observatory and
            Planetarium at Yale University and the iTelescope Network over the span of four weeks and determined the
            type and distance of the supernova. Reports in July of 2023 indicated that there were no hydrogen lines in
            SN 2023jvj&apos;s spectra, so we hypothesized that SN 2023jvj is a Type Ia supernova.
          </p>
          <p>
            To test our theory, we calibrated our photometric data to a standard system of Sloan magnitudes (6). We fit
            our calibrated values to a standard light curve model of known supernovae to our experimental data, enabling
            us to determine the supernova&apos;s type, distance, peak magnitude, and date of peak magnitude.
          </p>
          <p>
            Our conclusion was drawn based on light curve fitting and photometric analysis, proving there to be a
            decrease in brightness that matches the pattern of theoretical Type Ia supernovae models. As time continues,
            the brightness of SN 2023jvj is expected to decrease.
          </p>
          <p>
            Through our work, we were able to confirm that SN 2023jvj is a Type Ia supernova located at approximately{" "}
            <Math tex="1.246 \times 10^8" /> parsecs away from Earth, with a peak magnitude of 15.921 on Modified Julian
            Day 60,121.6. Our findings will help to reinforce the validity of existing models of how distant supernovae
            light emissions change over time by providing more empirical data that align with aforementioned models.
          </p>
        </section>

        {/* Section 2: Results */}
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Results</h2>
          <p>
            We sought to analyze supernova 2023jvj to expand knowledge about transient objects in our universe, better
            understand stellar evolution, and interaction between celestial bodies. By using a generalized fit of
            chi-squared analysis for 10,000 different values of distance moduli and plotting a contour color map, we
            identified a best-fit estimate for the distance modulus of SN 2023jvj, which is a measure of distance of the
            supernova from Earth. The darkest area of the graph represents the lowest level of uncertainty and therefore
            the best distance modulus and x-shift of the data. In the standard supernova light curve models we used for
            analysis, the peak light emission occurs 1.95 days after day 0 of the model; therefore, the x-shift is how
            much we shift day zero of the model so that the model (with a peak 1.95 days after) fits best with the
            experimental data (Figure 2). Thus, the estimated value (from the darkest point on the contour plot) for the
            x-shift of the data was approximately 60,119 Modified Julian Days, and the estimated distance modulus was
            approximately 35. After, we more precisely calculated the chi-squared for a distance modulus value around 35
            and an x-shift around 60,119 days using code and found that the best distance modulus was{" "}
            <Math tex="35.36 \pm 0.72" /> and the best x-shift was 60,119.6 Modified Julian Days. After adding the
            x-shift value to the initial 1.95 days, we found that the peak of SN 2023jvj occurred on 60,121.6 Modified
            Julian Day Number.
          </p>
          <p>
            Using the difference between the apparent and standard magnitudes (the y-shift of the graph) we then
            calculated the distance of the supernova as being <Math tex="12.5 \pm 4.6 \times 10^7" /> parsecs away from
            Earth.
          </p>

          <figure className="pt-2">
            <div className="overflow-hidden border border-rule bg-white p-3 md:p-4">
              <Image
                src="/projects/sn-2023jvj/fig2_contour.png"
                alt="Contour map of the distance modulus versus the Modified Julian Day Number of day zero on standard supernovae light curve models, colored by Reduced Chi Squared."
                width={1318}
                height={987}
                loading="eager"
                unoptimized
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Figure 2.</span> Estimation and Error of Distance Modulus of SN
              2023jvj. This is a contour map of the distance modulus (a measure of how far away the supernova is) versus
              the Modified Julian Day Number of day zero on standard supernovae light curve models, with the Reduced Chi
              Squared error being represented by color. Using the calculated magnitudes for the data, chi-squared
              analyses were performed for all different potential values of the distance modulus and Modified Julian Day
              Number; it is seen that the best-fit distance modulus (darkest area on the contour map) is approximately
              35 with day zero (the x-shift) of the model being around 60,119 Modified Julian Days.
            </figcaption>
          </figure>

          <p>
            To determine the supernova type, the apparent magnitude, or appeared brightness levels, of SN 2023jvj at
            each of the 7 observations (days in which we collected data) during the 4-week period was then fitted to
            different standard light curve models of four supernova types (Figure 3). Through the fitted models, we
            determined that SN 2023jvj was a Type Ia supernova, since the data did not fit the models of Type II or Ib
            supernovae well, but it instead fit the Type Ia light curve model with the least amount of error (a
            chi-squared value of 0.72). The model allowed us to successfully conclude that SN 2023jvj is a Type Ia
            supernova.
          </p>
        </section>
      </div>

      {/* Breakout Figure 3: 4-panel supernova type comparison */}
      <figure className="mx-auto my-12 max-w-[840px]">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/sn-2023jvj/fig3_types.png"
            alt="Sloan green apparent magnitudes of SN 2023jvj fitted to four standard supernova light curve models: Type IIP (A), Type IIL (B), Type Ia (C), and Type Ib (D)."
            width={1667}
            height={1266}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">Figure 3.</span> Observation data fitted to different standard light
          curves. The Sloan green apparent magnitudes of SN 2023jvj from each observation were fitted to four different
          supernovae standard models to determine the type of 2023jvj. The types include IIP (chi-squared value of 3.24)
          in graph A, IIL (chi-squared value of 2.34) in graph B, Ia (chi-squared value of 0.72) in graph C, and Ib
          (chi-squared value of 1.14) in graph D. It is seen that a Type Ia supernova fits best with the least amount of
          error.
        </figcaption>
      </figure>

      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <p>
            To determine the peak magnitude of SN 2023jvj and the date in which the peak occurred, we fit
            Sloan-calibrated magnitudes of SN 2023jvj over the span of four weeks with a standard Type Ia light curve to
            the data (Figure 4). The downward trend in magnitude resembles the light curve of a typical Type Ia
            supernova, although several data points have large uncertainty values due to poor weather and light
            pollution in New Haven that obscured visibility and worsened clarity. The model indicates that SN 2023jvj
            peaked on the Modified Julian Date 60,121.6 (June 26, 2023) with corresponding Sloan green and Sloan red
            magnitudes of 16.212 and 15.631, respectively. The model suggests that the supernova will continue to dim at
            a roughly linear rate over the coming weeks.
          </p>
        </section>
      </div>

      {/* Breakout Figure 4: Sloan green & red light curves */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/sn-2023jvj/fig4_lightcurve.png"
            alt="Standard Sloan green (left) and Sloan red (right) magnitudes of SN 2023jvj plotted against Modified Julian Day Number and fitted to a Type Ia standard light curve."
            width={2374}
            height={848}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">Figure 4.</span> Standard Sloan green and Sloan red magnitude of SN
          2023jvj fitted to a Type Ia light curve. The standard magnitudes of our observations are plotted against
          Julian days. They are then shifted to fit the standard light curve of a Type Ia supernova.
        </figcaption>
      </figure>

      {/* Section 3: Discussion & Section 4: Materials and Methods */}
      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Discussion</h2>
          <p>
            Through our performed photometric analysis, we were able to plot the brightness of supernova SN 2023jvj over
            time; based on the light curve of SN 2023jvj, we determined that it is a Type Ia supernova with a distance
            modulus of <Math tex="35.36 \pm 0.72" />, located roughly <Math tex="1.246 \times 10^8" /> parsecs away from
            Earth. The calibrated green and red magnitudes gradually dim over time, showing that SN 2023jvj is moving
            past its peak brightness. However, due to the short total span of our observation time as well as our
            uncertainties, no substantial change in the color index values over time can be seen. Therefore, the
            fluctuations depicted are likely due to instrumental and observational errors and are not significant.
          </p>
          <p>
            Type Ia supernovae tend to peak at SN 2023jvj&apos;s average luminosity of 15.921 because of the relatively
            fixed mass at which white dwarf stars explode (3). These supernovae are therefore useful for measuring
            Earth&apos;s distance from other galaxies based on their brightness. In this regard, the results of our
            study contribute to improving existing models of distant galaxies. By performing detailed photometric
            analysis on the brightness of SN 2023jvj over the course of a month, we contributed to the public
            information efforts of the American Association of Variable Star Observers database (AAVSO). Through our
            work, we have furthered developments in supernova research and understanding of their origins and behavior.
            Additionally, our studies of supernovae help our understanding of stellar evolution and the expansion of the
            universe as a whole by contributing to existing models of supernovae life and providing another data point
            on how far away various stars are. By comparing the absolute and apparent magnitudes of an observed object
            over time, as well as calculating its distance from Earth, scientists can use such relationships in changes
            in brightness to determine the speed in which the universe is expanding.
          </p>
          <p>
            An increase in observation time, beginning from the supernova&apos;s initial explosion and spanning over
            several weeks, would strengthen current conclusions of SN 2023jvj&apos;s type. To continue studying the
            behavior of SN 2023jvj, more green and red filter image data would be beneficial to further improve our
            models. In the future, we will develop automated methods for data processing and color calibrations in order
            to improve our models. New measurements of the supernova can also lead to a greater understanding of its
            composition and other physical properties.
          </p>
          <p>
            Overall, our team&apos;s photometric studies on SN 2023jvj deepened our understanding of this supernova and
            others of its type. Through our research, our hypothesis that supernova 2023jvj was a Type Ia supernova was
            supported by our findings, and so our data will contribute to the knowledge and research on Type Ia
            supernovae. Through our observations, we were able to increase the understanding of supernova classification
            as well as photometric analysis of transient celestial objects; the process and methods we use to calculate
            the type and distance modulus of the supernova will help future researchers in the field to more easily
            perform photometric analyses on other celestial bodies. By finding the type, distance modulus, magnitude,
            and date of peak magnitude of SN 2023jvj, we gained deeper insight into the nature of Type Ia supernovae and
            other transient objects, the physics behind stellar evolution, and the expansion of our universe.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Materials and Methods</h2>

          <h3 className="pt-2 text-[16px] font-medium tracking-tight text-ink">Observations</h3>
          <p>
            Over a four-week period, images of SN 2023jvj were taken using an (f/6.3) 12-inch Meade Schmidt Cassegrain
            Telescope with a SBIG STT1603ME CCD camera and a (f/8.9) 16-inch Ritchey-Chretien Telescope with an
            ASI2600MM Pro CMOS camera. With a right ascension of 13h 53m 02s and a declination of +16°49&apos;11&quot;,
            SN 2023jvj transited at approximately 20:00 EDT. Charge-Coupled Device (CCD) images were taken between 21:00
            EDT and 23:30 EDT to maximize the altitude of the supernova. To calibrate the telescopes, we used the
            application TheSkyX Pro to direct the instrument towards a calibration star, Arcturus, and ensure the
            telescope was focused. Once in focus, we slewed the telescope to the J2000 coordinates of SN 2023jvj (7). We
            took a series of images in the Sloan green and Sloan red filters with 1×1 binning to maximize the number of
            photons collected and exposure times ranging from 45 to 60 seconds to improve the signal-to-noise ratio.
          </p>
          <p>
            Additionally, we took images remotely through the iTelescope Network using the 17-inch Planewave Corrected
            Dall-Kirkham (CDK) Telescope (T17) at Siding Springs Observatory in Coonabarabran, Australia, and the 20-inch
            Planewave CDK Telescope (T11) at Utah Desert Remote Observatory. All of these images were 120-second exposures
            taken with 1×1 binning in Sloan green and Sloan red filters.
          </p>
          <p>
            By the end of the observation period using telescopes from the Leitner Family Observatory and Planetarium
            and iTelescope, we had collected 7 days of measurable data (Table 1). Dates were chosen with a few days in
            between so that changes were more prominent and so we could observe a larger portion of the
            supernova&apos;s life, but telescope availability at the Leitner Family Observatory and Planetarium and
            through the iTelescope network was also a contributing factor.
          </p>

          <figure className="pt-2">
            <div className="overflow-x-auto border border-rule bg-white">
              <table className="w-full border-collapse text-left text-[13.5px] tabular-nums">
                <thead>
                  <tr className="border-b border-rule text-[12px] font-medium tracking-wide text-ink-muted">
                    <th className="px-4 py-2.5">Date</th>
                    <th className="px-4 py-2.5">Telescope</th>
                    <th className="px-4 py-2.5">Filter</th>
                    <th className="px-4 py-2.5 text-right">Exposure Time (sec)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/60">
                  {OBSERVATIONS.map((obs) =>
                    obs.filters.map((entry, idx) => (
                      <tr key={`${obs.date}-${entry.filter}`}>
                        <td className="px-4 py-2 text-ink">{idx === 0 ? obs.date : ""}</td>
                        <td className="px-4 py-2 text-ink">{idx === 0 ? obs.telescope : ""}</td>
                        <td className="px-4 py-2 text-ink-muted">{entry.filter}</td>
                        <td className="px-4 py-2 text-right text-ink">{entry.exposure}</td>
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Table 1.</span> Measurable observations collected over the 4-week
              period. The table provides information about each observation, including the date, telescope model,
              filter, and exposure time (number of images × seconds).
            </figcaption>
          </figure>

          <h3 className="pt-4 text-[16px] font-medium tracking-tight text-ink">Photometric Analysis</h3>
          <p>
            To perform a photometric analysis on SN 2023jvj, we calibrated the supernova against standard stars to find
            the magnitude and calculate the chi-squared value of uncertainty. Through computer astronomy software, such
            as MaximDL and AstroImageJ, and transformation equations, we calibrated our images to find the apparent
            magnitude of SN 2023jvj relative to its surrounding stars in a process known as aperture photometry.
            Consequently, we were able to reach our goal of finding the supernova&apos;s type by plotting a light curve
            of its magnitude over time and calculating the distance modulus.
          </p>
          <p>
            After collecting our data, we used the software Maxim DL to process the measurable images for each date by
            implementing dark frame subtraction and image alignment through automatic star-matching. We then
            median-combined images that were taken through the same filter.
          </p>
          <p>
            After using the plate-solving function available through the website Astrometry.net, we identified 20
            calibration stars from both Sloan green and Sloan red median-combined images. These stars helped us
            standardize all of our data. Additionally, we created star finder charts for these calibration stars (Figure
            5). The standard Sloan green and Sloan red magnitudes of these stars were determined using APASS data by
            matching the right ascension and declination of SN 2023jvj and the field of view of the telescope with the
            largest diameter — the T11 telescope in Utah. With these standard magnitudes, we were able to apply standard
            transformation equations of the Sloan green and Sloan red filters to determine the photometric calibration
            of our supernova.
          </p>

          <figure className="pt-2">
            <div className="overflow-hidden border border-rule bg-white p-3 md:p-4">
              <Image
                src="/projects/sn-2023jvj/fig5_finder.png"
                alt="Star finder chart of APASS calibration stars surrounding SN 2023jvj plotted by Right Ascension and Declination, labeled by standard Sloan green magnitudes."
                width={1362}
                height={994}
                loading="eager"
                unoptimized
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Figure 5.</span> Standard magnitudes of Sloan green calibration
              stars at their corresponding Right Ascension (RA) and Declination (Dec), taken from the AAVSO Photometric
              All-Sky Survey. The dots represent calibration stars surrounding the supernova labeled by their
              magnitudes, and &ldquo;X&rdquo; marks the location of SN 2023jvj.
            </figcaption>
          </figure>

          <p>
            In the equations below, <Math tex="v" /> (green) and <Math tex="r" /> (red) are instrumental magnitudes,{" "}
            <Math tex="V" /> (green) and <Math tex="R" /> (red) are standard magnitudes, and{" "}
            <Math tex="T_{vr}" />, <Math tex="C_{vr}" />, <Math tex="T_V" />, and <Math tex="C_V" /> are the
            transformation coefficients. We calibrated each image using the flux of the calibration stars with the
            following transformation equations:
          </p>

          <Math
            display
            tex="\begin{aligned} V - R &= T_{vr}(v - r) + C_{vr} \\ V &= v + T_V(V - R) + C_V \end{aligned}"
          />

          <p>
            Through linear transformations and color calibrations, we were able to standardize all the values to the
            Sloan system. We graphed <Math tex="G - R" /> vs. <Math tex="g - r" /> as well as <Math tex="G - g" /> vs.{" "}
            <Math tex="G - R" /> using the calibration star data to find the correlation between instrumental magnitudes
            and standard Sloan magnitudes. Through least-squares regression line (LSRL) fitting, we solved for the
            best-fit slope (<Math tex="T" />) and y-intercept (<Math tex="C" />) in order to calibrate each night of
            data (8).
          </p>
          <p>
            We calculated <Math tex="G - R" />, or the color index, of SN 2023jvj using transformation coefficients
            (Table 2). Additionally, these coefficients were used to calculate the standard Sloan green and Sloan red
            magnitudes of the supernova in order to generate a light curve.
          </p>

          <figure className="pt-2">
            <div className="overflow-x-auto border border-rule bg-white">
              <table className="w-full border-collapse text-left text-[13.5px] tabular-nums">
                <thead>
                  <tr className="border-b border-rule text-[12px] font-medium tracking-wide text-ink-muted">
                    <th className="px-4 py-2.5">Date</th>
                    <th className="px-4 py-2.5 text-right">
                      <Math tex="T_{vr}" />
                    </th>
                    <th className="px-4 py-2.5 text-right">
                      <Math tex="C_{vr}" />
                    </th>
                    <th className="px-4 py-2.5 text-right">
                      <Math tex="T_V" />
                    </th>
                    <th className="px-4 py-2.5 text-right">
                      <Math tex="C_V" />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule/60">
                  {COEFFICIENTS.map((row) => (
                    <tr key={row.date}>
                      <td className="px-4 py-2 text-ink">{row.date}</td>
                      <td className="px-4 py-2 text-right text-ink">{row.tvr}</td>
                      <td className="px-4 py-2 text-right text-ink">{row.cvr}</td>
                      <td className="px-4 py-2 text-right text-ink">{row.tv}</td>
                      <td className="px-4 py-2 text-right text-ink">{row.cv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Table 2.</span> Best-fit slopes (<Math tex="T" />) and y-intercepts
              (<Math tex="C" />) for each observation date. This was calculated using transformation equations.
            </figcaption>
          </figure>

          <p>
            However, on July 6, 2023, images were taken in only the red filter. Given that there were no images in the
            green filter, we could not perform color correction on the color index to yield the magnitude of SN 2023jvj.
            Therefore, we only calculated the instrumental to standard offset. We solved for the instrumental red
            magnitudes of the calibration stars and compared them to APASS standard green and red magnitudes. We found
            the average difference between the instrumental red and standard red, as well as the average difference
            between the instrumental red and the standard green values of the calibration stars. These average
            differences (25.36 for <Math tex="G - r" /> and 24.73 for <Math tex="R - r" />) were added to the
            supernova&apos;s instrumental magnitude to obtain standard values. However, this method results in higher
            uncertainty values and greater potential error.
          </p>
          <p>
            To calculate the error and the goodness of fit of the data points, one can use chi-squared analysis (9) to
            determine the root mean square (RMS) value (10):
          </p>

          <Math display tex="\chi^2 = \sum \frac{(y_i - f(x_i))^2}{\sigma^2}" />

          <p>
            where <Math tex="y_i" /> is the predicted value and <Math tex="f(x_i)" /> is the calibrated data. Using the
            chi-squared value of uncertainty, one can also find the level of variance and therefore the RMS:
          </p>

          <Math display tex="V = \sigma^2 = \frac{\chi^2}{N - n}" />

          <p>
            where <Math tex="N" /> is the number of data points and <Math tex="n" /> is the degree of freedom. Using the{" "}
            <Math tex="T_{vr}" /> and <Math tex="C_{vr}" /> values from least-square regressions, we were able to solve
            for chi-squared and the RMS with 2 degrees of freedom. Our line of best fit minimizes chi-squared (Figure
            6).
          </p>
        </section>
      </div>

      {/* Breakout Figure 6: Color calibration LSR fits */}
      <figure className="my-12">
        <div className="overflow-hidden border border-rule bg-white p-3 md:p-5">
          <Image
            src="/projects/sn-2023jvj/fig6_calibration.png"
            alt="Least-squares regression lines for APASS calibration stars taken on 07/25/2023: G - R vs. g - r color index (left) and G - g magnitude vs. G - R color index (right)."
            width={2738}
            height={961}
            loading="eager"
            unoptimized
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mx-auto mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">Figure 6.</span> <Math tex="G - g" /> vs. <Math tex="G - R" /> of
          APASS calibration stars. These are images taken on 07/25/2023, fit to a linear function. The red line depicts
          the least-squares regression (LSR) line of the uncalibrated magnitude, obtained from performing photometric
          analysis of SN 2023jvj, subtracted from the calibrated magnitude, obtained from measuring the brightness of
          stars with known magnitudes, versus the uncalibrated color index in the left graph. In the right, the LSR line
          depicts the relationship between the difference in the calibrated and uncalibrated green magnitude versus the
          calibrated color index. The slopes and the y-intercepts of these lines are the transformation coefficients in
          Table 2.
        </figcaption>
      </figure>

      {/* Distance Modulus, Acknowledgments, References, Footer */}
      <div className="mx-auto max-w-[680px] space-y-12 text-[15.5px] leading-[1.78] text-ink">
        <section className="space-y-4">
          <h3 className="text-[16px] font-medium tracking-tight text-ink">Distance Modulus</h3>
          <p>
            To find the distance from the Earth to the supernova, one can use the distance modulus equation, which is
            defined by the following formula:
          </p>

          <Math display tex="m - M = -5 + 5\log(D)" />

          <p>
            where <Math tex="m" /> is the apparent magnitude and <Math tex="M" /> is the absolute magnitude. Solving for{" "}
            <Math tex="D" />, the distance in parsecs:
          </p>

          <Math display tex="\frac{m - M + 5}{5} = \frac{35.36 \pm 0.72 + 5}{5} = \log(D)" />

          <p>
            Therefore, the distance of SN 2023jvj is <Math tex="12.5 \pm 4.6 \times 10^7" /> parsecs away from Earth.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">Acknowledgments</h2>
          <p>
            This research paper was made possible by the Yale Summer Program in Astrophysics (YSPA) at the Leitner
            Family Observatory and Planetarium. We thank the institution for providing the funding for our research. We
            thank the following people for their significant contributions: the YSPA teaching assistants — Julia Levy,
            Christopher Santiago, Tristan Weaver, and Tai Zheng — for supporting our team throughout the whole process,
            and the YSPA program manager — Ms. Kimberly Nucifora — for giving us the incredible opportunity to conduct
            astrophysics research.
          </p>
          <p className="text-[13px] leading-relaxed text-ink-muted">
            Received: October 21, 2023 · Accepted: April 12, 2024 · Published: September 3, 2024
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-medium tracking-tight text-ink">References</h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-[13.5px] leading-[1.65] text-ink-muted">
            <li>
              &ldquo;The Chandrasekhar Limit.&rdquo; The University of Texas at Austin.{" "}
              <a
                href="https://farside.ph.utexas.edu/teaching/sm1/lectures/node88.html"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                farside.ph.utexas.edu/teaching/sm1/lectures/node88.html
              </a>
              . Accessed 3 Aug. 2023.
            </li>
            <li>
              &ldquo;Imagine the Universe!&rdquo; National Aeronautics and Space Administration.{" "}
              <a
                href="https://imagine.gsfc.nasa.gov/"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                imagine.gsfc.nasa.gov
              </a>
              . Accessed 4 Aug. 2023.
            </li>
            <li>
              &ldquo;Stellar Evolution: The Life and Death of Our Luminous Neighbors.&rdquo; University of Michigan, Ann
              Arbor.{" "}
              <a
                href="https://websites.umich.edu/~gs265/star.htm"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                websites.umich.edu/~gs265/star.htm
              </a>
              . Accessed 3 Aug. 2023.
            </li>
            <li>
              &ldquo;Supernovae: Why study them? What can they teach us about finding life beyond Earth?&rdquo; Universe
              Today.{" "}
              <a
                href="https://www.universetoday.com/167614/supernovae-why-study-them-what-can-they-teach-us-about-finding-life-beyond-earth"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                universetoday.com/167614/supernovae-why-study-them-what-can-they-teach-us-about-finding-life-beyond-earth
              </a>
              . Accessed 22 July 2024.
            </li>
            <li>
              Kaur, Kanwar, and Pankaj Joshi. &ldquo;Fundamentals of Differential and All-Sky Aperture Photometry
              Analysis for an Open Cluster.&rdquo; <em>Bulgarian Astronomical Journal</em>, vol. 35, 7 Sep. 2022, p. 60.{" "}
              <a
                href="https://doi.org/10.48550/arXiv.2209.03015"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                https://doi.org/10.48550/arXiv.2209.03015
              </a>
              .
            </li>
            <li>
              Mallama, Anthony. &ldquo;Sloan Magnitudes for the Brightest Stars.&rdquo;{" "}
              <em>Journal of the American Association of Variable Star Observers</em>, vol. 42, 8 July 2014, pp. 1–8.{" "}
              <a
                href="https://www.aavso.org/sites/default/files/jaavso/v42n2/443.pdf"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                aavso.org/sites/default/files/jaavso/v42n2/443.pdf
              </a>
              .
            </li>
            <li>
              Alfaraj, Nasir. &ldquo;A Review of Charge-Coupled Device Image Sensors.&rdquo; The University of Toronto,
              9 Feb. 2017, pp. 1–18.{" "}
              <a
                href="https://doi.org/10.13140/RG.2.2.10971.77608"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                https://doi.org/10.13140/RG.2.2.10971.77608
              </a>
              .
            </li>
            <li>
              Watson, Geoffrey. &ldquo;Linear Least Squares Regression.&rdquo;{" "}
              <em>The Annals of Mathematical Statistics</em>, vol. 38, no. 6, Dec. 1967, pp. 1679–99.{" "}
              <a
                href="https://doi.org/10.1214/aoms/1177698603"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                https://doi.org/10.1214/aoms/1177698603
              </a>
              .
            </li>
            <li>
              McHugh, Mary. &ldquo;The Chi-Square Test of Independence.&rdquo; <em>Biochemia Medica</em>, vol. 23, no.
              2, 15 June 2013, pp. 143–9.{" "}
              <a
                href="https://doi.org/10.11613/BM.2013.018"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                https://doi.org/10.11613/BM.2013.018
              </a>
              .
            </li>
            <li>
              &ldquo;Root-Mean-Square.&rdquo; Wolfram MathWorld.{" "}
              <a
                href="https://mathworld.wolfram.com/Root-Mean-Square.html"
                target="_blank"
                rel="noreferrer"
                className="link-rule text-ink transition-colors duration-300"
              >
                mathworld.wolfram.com/Root-Mean-Square.html
              </a>
              . Accessed 4 Aug. 2023.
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
              href={project.doiUrl}
              target="_blank"
              rel="noreferrer"
              className="link-rule transition-colors duration-300 hover:text-ink"
            >
              DOI
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
