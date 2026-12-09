import type { UnitModule } from "./types";
import { ChaosLab, RadarLab, ReliabilityLab } from "@/nimbus/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    track: "advanced",
    title: "Forecasting",
    blurb:
      "From the weather balloon to the supercomputer: how the atmosphere is observed, stepped forward on a grid and forecast as probabilities — and how to measure honestly whether a forecast is any good.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "observing-the-weather",
      unitId: "u5",
      title: "Observing the Atmosphere",
      subtitle:
        "Thousands of stations, balloons, radars and satellites measure the atmosphere hour by hour. What each actually measures, and how a radar turns echoes into rain and wind.",
      buildsOn: ["highs-and-lows"],
      Theory: () => (
        <>
          <h2>A planet-wide instrument</h2>
          <p>
            Every forecast starts from a snapshot of the atmosphere as it is now, and the snapshot is
            assembled from a global observing system coordinated by the World Meteorological Organization.
            No single instrument sees everything; each one measures something specific, in some places, at
            some times. Knowing what each really measures is the first step to judging a forecast.
          </p>

          <h2>On the ground and at sea</h2>
          <p>
            More than ten thousand land stations report at least every few hours, most of them automatic:
            temperature and humidity in a ventilated screen at 2 m, pressure, wind at 10 m, precipitation,
            sunshine, visibility, and cloud base from a <strong>ceilometer</strong>, a laser pointed straight
            up. Ships, moored and drifting buoys and thousands of diving ocean floats add the sea surface and
            the ocean below. Surface stations are dense in Europe and thin over oceans, deserts and the
            poles — a gap the rest of the system has to fill.
          </p>

          <h2>Up through the atmosphere</h2>
          <p>
            Twice a day, at 00 and 12 UTC, around 800 stations worldwide release a
            <strong> radiosonde</strong>: a small instrument package under a hydrogen or helium balloon. It
            rises at about 5 m/s for an hour and a half to two hours, reporting temperature, humidity and
            pressure, while its GPS drift gives the wind at every level, until the balloon bursts at around
            30 km. Radiosondes give the vertical profiles of lesson 4.1 directly. Commercial aircraft add
            thousands more wind and temperature reports every day along their routes and during take-off and
            landing.
          </p>

          <h2>Radar: seeing the rain</h2>
          <p>
            A weather radar sends out short pulses of microwaves (the German network uses 17 radars at a
            wavelength of about 5 cm) and listens for the echo from raindrops, snowflakes and hail. Three
            things come back:
          </p>
          <ul>
            <li>
              <strong>Distance</strong>, from the delay: the pulse travels out and back at the speed of
              light, so a target at range r returns after
              <span className="formula" style={{ display: "block" }}>
                t = 2r ÷ c
                <span className="note">100 km away: 0.67 milliseconds</span>
              </span>
            </li>
            <li>
              <strong>Intensity</strong>, from the strength of the echo (the reflectivity, in dBZ). Bigger
              drops reflect far more strongly, roughly with the sixth power of their diameter, so the echo is
              converted into a rain rate with an empirical formula. Hail gives very strong echoes.
            </li>
            <li>
              <strong>Motion</strong>, from the Doppler shift: drops moving towards the radar return the
              signal at a slightly higher frequency, those moving away at a lower one. Only the part of the
              motion along the beam is seen:
              <span className="formula" style={{ display: "block" }}>
                Δf = 2v ÷ λ
                <span className="note">v is the speed towards or away from the radar; 10 m/s at λ = 5.3 cm gives about 380 Hz</span>
              </span>
            </li>
          </ul>
          <p>
            Because the Doppler radar sees only the component along its beam, a uniform wind appears as a
            pattern: strongest approaching on the upwind side, strongest receding on the downwind side, and
            zero where the beam is at right angles to the wind. From that pattern forecasters read the wind
            direction and speed; a tight couplet of approaching and receding velocities side by side reveals
            the rotation of a mesocyclone. Radar has limits: the beam travels straight while Earth curves
            away beneath it, so far from the radar it overshoots low rain, and mountains block it.
          </p>

          <h2>Satellites: seeing everything</h2>
          <ul>
            <li>
              <strong>Geostationary satellites</strong>, 35,786 km above the equator, keep pace with Earth&rsquo;s
              rotation and watch the same disc continuously. Europe&rsquo;s Meteosat scans the full disc every
              10 minutes and Europe more often still: these are the cloud films of the TV weather.
            </li>
            <li>
              <strong>Polar-orbiting satellites</strong>, about 800 km up, pass over every point twice a day.
              Their infrared and microwave <em>sounders</em> measure the radiation emitted at many wavelengths
              and so work out temperature and humidity at many heights, over every ocean and desert. Of all
              observations, these make the largest difference to forecast quality.
            </li>
          </ul>
          <p>
            Satellite images come in channels. <strong>Visible</strong> images show reflected sunlight —
            thick clouds bright, thin ones grey — and go dark at night. <strong>Infrared</strong> images show
            the temperature of whatever radiates, so cold, high cloud tops appear bright and low warm cloud
            dark, day and night. <strong>Water-vapour</strong> channels show moisture in the middle
            troposphere even where there is no cloud, revealing the swirls of the jet stream.
          </p>
          <div className="callout note">
            <span className="co-title">From measurements to a starting point</span>
            <p>
              Observations are scattered, uneven and each has its errors. Forecast centres combine them with
              the previous short forecast in a step called <strong>data assimilation</strong>, which weighs
              each source by how trustworthy it is and produces a complete, physically consistent picture of
              the atmosphere — the starting point for the next forecast (lesson 5.2).
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Doppler Radar Sweep",
        intro: (
          <>
            <p>
              A radar at the centre sweeps its beam round, with rings every 25 km out to 150 km. Rain cells
              drift with a wind you set. Switch between the two things a Doppler radar measures:
              <em> reflectivity</em> (how much rain) and <em>radial velocity</em> (green: moving towards the
              radar; red: moving away). Click on an echo to see the pulse delay that gave its distance and the
              Doppler shift that gave its speed. The radar wavelength is 5.3 cm, as in the German network;
              the beam&rsquo;s rise with distance assumes the standard refraction of the atmosphere.
            </p>
            <ul>
              <li>Pick an echo 100 km away. Check that the delay is 2r ÷ c.</li>
              <li>Switch to velocity. Where is the line of zero velocity, and what does it tell you about the wind direction?</li>
              <li>How high above the ground is the beam at 150 km? What rain would it miss?</li>
            </ul>
          </>
        ),
        Component: RadarLab,
      },
      quiz: [
        {
          q: "How does a weather radar work out how far away a rain shower is?",
          choices: [
            "From how bright the echo is",
            "From the time the pulse takes to go out and come back",
            "From the Doppler shift of the echo",
            "From the angle of the antenna",
          ],
          answer: 1,
          explain:
            "The pulse travels at the speed of light out and back, so range = c × t ÷ 2. A delay of 0.67 ms means 100 km.",
        },
        {
          q: "A Doppler radar measures a radial velocity of zero for rain that is clearly moving. Why?",
          choices: [
            "The rain is too light to measure",
            "The radar is switched to reflectivity mode",
            "The rain is moving at right angles to the beam, so none of its motion is towards or away from the radar",
            "Doppler radars only measure vertical motion",
          ],
          answer: 2,
          explain:
            "Doppler measures only the component along the beam. Where the wind blows across the beam, the radial velocity is zero — and that line reveals the wind direction.",
        },
        {
          q: "Which satellite image shows high, cold cloud tops as bright even at night?",
          choices: ["Infrared", "Visible", "Radar", "Ultraviolet"],
          answer: 0,
          explain:
            "Infrared images show emitted heat radiation. Cold, high cloud tops are displayed bright, and the channel works day and night.",
        },
        {
          q: "What do radiosondes measure that surface stations cannot?",
          choices: [
            "The rain at the ground",
            "Ocean temperatures",
            "Cloud cover in eighths",
            "Temperature, humidity, pressure and wind at every height up to about 30 km",
          ],
          answer: 3,
          explain:
            "A balloon-borne sonde gives a full vertical profile twice a day — the soundings used to judge stability and to start forecast models.",
        },
        {
          q: "Why are polar-orbiting satellites so important for forecasts?",
          choices: [
            "They are closer to the clouds than radars",
            "Their sounders measure temperature and humidity profiles over the whole globe, including oceans with no stations",
            "They take pictures every minute",
            "They measure rain directly at the ground",
          ],
          answer: 1,
          explain:
            "Most of the planet has no stations. Infrared and microwave sounders fill those gaps with profiles everywhere, and they improve forecasts more than any other observation type.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "forecast-models",
      unitId: "u5",
      title: "Forecast Models and Chaos",
      subtitle:
        "Today's forecasts are computed: the atmosphere on a grid, stepped forward by the laws of physics. Why tiny errors grow until they swamp the forecast, and how ensembles turn that into odds.",
      buildsOn: ["observing-the-weather", "global-circulation"],
      Theory: () => (
        <>
          <h2>Weather as a physics problem</h2>
          <p>
            In 1904 the Norwegian Vilhelm Bjerknes argued that forecasting should be a problem in physics:
            if you know the state of the atmosphere now and the laws that govern it, you can calculate its
            state later. The laws are familiar: Newton&rsquo;s second law for the moving air (with the
            pressure-gradient and Coriolis forces of unit 2), conservation of mass, the first law of
            thermodynamics for heating and cooling, and a budget for water in all its phases.
          </p>
          <p>
            In 1922 Lewis Fry Richardson tried it by hand: a six-hour forecast for two points in Germany that
            took him weeks and came out wildly wrong, largely because his starting data were not balanced.
            He imagined a hall of 64,000 human computers working in step. The first successful computer
            forecast came in 1950 on ENIAC, and since then forecasting has been a story of faster machines,
            better physics and many more observations.
          </p>

          <h2>The atmosphere on a grid</h2>
          <p>
            A model divides the atmosphere into boxes: a horizontal grid of points covering the globe,
            stacked in 100 or more layers up to the stratosphere and beyond. Each box holds a temperature,
            wind, pressure and moisture. The equations are then stepped forward a few minutes at a time,
            each step using the neighbours to work out how every box changes. Global models today use grid
            spacings of about 9–13 km (the European centre ECMWF about 9 km, the German weather service&rsquo;s
            ICON about 13 km); regional models over Germany use about 2 km.
          </p>
          <p>
            Anything smaller than a grid box — individual clouds, turbulence, a thunderstorm updraft — cannot
            be calculated directly. It has to be represented by rules of thumb that estimate its average
            effect, called <strong>parameterisations</strong>, and these are one of the main sources of model
            error. A 2 km model can start to represent thunderstorms explicitly; a 9 km model cannot.
          </p>

          <h2>The butterfly</h2>
          <p>
            In 1961 Edward Lorenz at MIT restarted a simple weather simulation from numbers he had printed
            earlier, typing 0.506 instead of the stored 0.506127. Within a simulated couple of months the two
            runs had nothing in common. The atmosphere, he realised, is <strong>chaotic</strong>: tiny
            differences in the starting state grow, roughly doubling every day or two for the large weather
            systems and much faster for small features like showers, until the forecast is no better than a
            random day from the same season.
          </p>
          <p>
            Since no measurement is perfect and the grid always misses something, every forecast starts with
            small errors and every forecast therefore has a horizon. For the day-to-day weather it is about
            two weeks. Within it, skill has improved steadily: a five-day forecast today is about as good as
            a three-day forecast was in the 1990s — roughly one day of useful lead time gained per decade.
          </p>

          <h2>Ensembles: forecasting the uncertainty</h2>
          <p>
            Instead of running the model once, forecast centres run it many times from slightly different
            starting states, all consistent with the observations, and often with slightly different
            physics. This is an <strong>ensemble</strong>; ECMWF runs 51 members twice a day. When the members
            agree, confidence is high; when they fan out, the forecast is uncertain, and the ensemble says by
            how much.
          </p>
          <div className="formula">
            probability ≈ members showing the event ÷ all members
            <span className="note">if 31 of 51 members give rain at your town tomorrow, the chance is about 60 %</span>
          </div>
          <p>
            That is where &ldquo;60 % chance of rain&rdquo; comes from (lesson 5.3). The spread itself is
            information: on some days a seven-day forecast is reliable; on others even two days ahead is
            uncertain, and an honest forecast says so.
          </p>
          <div className="callout note">
            <span className="co-title">Machine-learning models</span>
            <p>
              Since 2023, forecast models built with machine learning — trained on decades of reconstructed
              past weather rather than programmed with the equations — have matched or beaten traditional
              models on many standard scores, at a tiny fraction of the computing cost; ECMWF began running
              one operationally in 2025. They still depend on the physics-based system for their training
              data and for the analysis they start from, and chaos limits them exactly as it limits every
              other model.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Two Almost Identical Starts",
        intro: (
          <>
            <p>
              The model here is the toy atmosphere Lorenz himself used in 1963: three equations describing a
              fluid heated from below, which keeps flipping irregularly between two regimes, like a weather
              pattern switching between &ldquo;warm and dry&rdquo; and &ldquo;cool and wet&rdquo;. Two runs
              start from states differing by the tiny amount you choose. Watch them track each other, then
              part. Add an ensemble of members with similarly tiny differences to see how the spread — and the
              forecast probability of being in the warm regime — evolves. The time scale is arbitrary;
              one model time unit is shown as one &ldquo;day&rdquo;.
            </p>
            <ul>
              <li>Start the two runs 0.001 apart. On which day do they visibly separate?</li>
              <li>Make the starting error a thousand times smaller. How many days do you gain?</li>
              <li>Turn on the ensemble. When does the probability of the warm regime drift towards 50 %?</li>
            </ul>
          </>
        ),
        Component: ChaosLab,
      },
      quiz: [
        {
          q: "What does a numerical weather prediction model actually do?",
          choices: [
            "It looks up past weather that resembles today and copies what happened next",
            "It steps the equations of motion, mass, energy and water forward in time on a three-dimensional grid",
            "It extrapolates the movement of clouds on satellite images",
            "It averages the forecasts of human experts",
          ],
          answer: 1,
          explain:
            "A model is the laws of physics applied box by box, a few minutes at a time, from a starting state built from observations.",
        },
        {
          q: "Why are processes such as individual clouds 'parameterised' in a global model?",
          choices: [
            "They are smaller than a grid box, so their average effect has to be estimated",
            "They do not affect the weather",
            "They are too fast for satellites to see",
            "They only occur in the tropics",
          ],
          answer: 0,
          explain:
            "With boxes about 10 km across, a single cumulus cloud falls through the grid. Its effect on heat, moisture and momentum is estimated with rules instead.",
        },
        {
          q: "What did Lorenz discover when he rounded 0.506127 to 0.506?",
          choices: [
            "His computer had a fault",
            "Rounding makes forecasts more accurate",
            "The atmosphere always returns to the same state",
            "Tiny differences in the starting state grow until the two forecasts are completely different",
          ],
          answer: 3,
          explain:
            "This sensitivity to initial conditions — chaos — sets a limit of about two weeks on detailed weather forecasts.",
        },
        {
          q: "In an ensemble of 51 members, 13 show more than 20 mm of rain tomorrow. The probability of more than 20 mm is about…",
          choices: ["13 %", "51 %", "25 %", "65 %"],
          answer: 2,
          explain: "13 ÷ 51 ≈ 0.25, about a 25 % chance.",
        },
        {
          q: "What does a wide spread between ensemble members tell you?",
          choices: [
            "The model has crashed",
            "The weather will be extreme",
            "The forecast is uncertain: small differences in the start lead to very different outcomes",
            "The observations were all wrong",
          ],
          answer: 2,
          explain:
            "Spread measures predictability. A tight ensemble means confidence; a wide one means the outcome really is uncertain on that day.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "reading-forecasts",
      unitId: "u5",
      title: "Reading and Scoring Forecasts",
      subtitle:
        "What a 60 % chance of rain actually promises, how forecasters are held to account, and why 'same as today' is the benchmark every forecast must beat.",
      buildsOn: ["forecast-models"],
      Theory: () => (
        <>
          <h2>What &ldquo;60 % chance of rain&rdquo; means</h2>
          <p>
            A probability of precipitation is a statement about one place and one period: the chance that at
            least a small, measurable amount of rain (typically 0.1–0.2 mm) falls at your location during, say,
            tomorrow. It does <em>not</em> mean it will rain for 60 % of the day, or over 60 % of the area.
            It means that on all the days when the forecaster says 60 %, it should rain at your spot on about
            six out of ten.
          </p>
          <p>
            That makes a single probability forecast impossible to call right or wrong. If it says 60 % and
            stays dry, nothing was broken: four days in ten should be dry. A probability forecast can only be
            judged over many days — and then it can be judged quite sharply.
          </p>

          <h2>Reliability: do the numbers mean what they say?</h2>
          <p>
            Collect every day on which the forecast said 30 % and count how often it rained; then the same for
            40 %, 50 % and so on. For a <strong>reliable</strong> forecaster the observed frequencies match the
            forecast probabilities: rain on 30 % of the &ldquo;30 %&rdquo; days, on 70 % of the &ldquo;70 %&rdquo;
            days. Plotted against each other they fall on the diagonal of a <strong>reliability diagram</strong>.
            Points below the diagonal mean the forecaster cries wolf (over-forecasting); points above it mean
            rain is being under-forecast. Good weather services are close to reliable for rain.
          </p>

          <h2>The Brier score</h2>
          <p>
            Reliability is not enough: someone who always forecasts the long-term average (&ldquo;30 % every
            day&rdquo;) is perfectly reliable and perfectly useless. A forecast should also be
            <em> sharp</em> — confidently high on rainy days and low on dry ones. The standard single score
            that rewards both is the <strong>Brier score</strong>: for each day, square the difference between
            the forecast probability p and what happened, o (1 if it rained, 0 if not), and average.
          </p>
          <div className="formula">
            BS = average of (p − o)²
            <span className="note">0 is perfect; saying 70 % on a day it rains costs (0.7 − 1)² = 0.09</span>
          </div>

          <h2>Skill: better than what?</h2>
          <p>
            A score means little on its own: forecasting rain in the Sahara is easy. Forecasts are therefore
            compared with simple reference forecasts that need no meteorology at all:
          </p>
          <ul>
            <li><strong>Climatology</strong>: always forecast the long-term average for that place and season.</li>
            <li>
              <strong>Persistence</strong>: tomorrow will be the same as today. It is surprisingly hard to beat
              a day ahead, because weather often lasts for days.
            </li>
          </ul>
          <div className="formula">
            skill score = 1 − score(forecast) ÷ score(reference)
            <span className="note">1 is perfect, 0 is no better than the reference, negative is worse</span>
          </div>
          <p>
            For temperature, the usual score is the <strong>mean absolute error</strong>: the average size of
            the miss, in °C. A good forecast of tomorrow&rsquo;s maximum temperature today misses by about 1–1.5 °C
            on average; five days ahead, by about 2–2.5 °C. Persistence of the daily maximum typically misses by
            2–3 °C in changeable Central European weather.
          </p>
          <div className="callout note">
            <span className="co-title">Using forecasts well</span>
            <p>
              Read the probability, not just the icon: a cloud with a raindrop may mean 20 % or 90 %. For
              decisions, weigh the probability against what is at stake: 20 % may be enough to take the
              washing in, and far too much to start a mountain tour into an area where thunderstorms are
              possible. Look at more than one day: if tomorrow&rsquo;s forecast keeps changing from run to
              run, it is uncertain, whatever the app shows. Warnings from the national weather service (in
              Germany, the DWD) are issued for exactly the days when the stakes are high.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Month of Forecasts",
        intro: (
          <>
            <p>
              You are the forecaster for a simulated month of 30 days at a mid-latitude town. Each day you get
              the clues a forecaster would have — the barometer trend, the sky and what the model ensemble
              says — and you issue a probability of rain for tomorrow. Then the day happens. The outcomes are
              drawn from the true odds behind the clues, so even a perfect forecaster will sometimes be
              &ldquo;wrong&rdquo;. At the end, look at your reliability diagram and your Brier score against
              climatology. Or let one of the automatic forecasters play the month to compare styles.
            </p>
            <ul>
              <li>Play the month yourself. Is your diagram close to the diagonal?</li>
              <li>Run the &ldquo;always 30 %&rdquo; forecaster. Why is it reliable but without skill?</li>
              <li>Run the overconfident forecaster that only ever says 0 % or 100 %. What happens to its Brier score?</li>
            </ul>
          </>
        ),
        Component: ReliabilityLab,
      },
      problems: [
        {
          prompt: "A forecast gave a 70 % chance of rain, and it rained. What is the Brier score for that single day?",
          answer: 0.09,
          unit: "",
          tolerancePct: 2,
          hint: "(p − o)² with p = 0.7 and o = 1.",
          explain: "(0.7 − 1)² = (−0.3)² = 0.09. Had it stayed dry, the score would have been 0.7² = 0.49.",
        },
        {
          prompt:
            "Four days of forecasts: 80 % (rain fell), 20 % (dry), 60 % (dry), 90 % (rain fell). What is the Brier score over the four days?",
          answer: 0.1125,
          unit: "",
          tolerancePct: 2,
          hint: "Square each miss: (0.8 − 1)², (0.2 − 0)², (0.6 − 0)², (0.9 − 1)², then average.",
          explain: "0.04 + 0.04 + 0.36 + 0.01 = 0.45, and 0.45 ÷ 4 = 0.1125. The 60 % on a dry day cost the most.",
        },
        {
          prompt:
            "Over a season a forecaster scores a Brier score of 0.12, while always forecasting the climatological probability scores 0.24. What is the Brier skill score?",
          answer: 0.5,
          unit: "",
          tolerancePct: 2,
          hint: "Skill = 1 − forecast ÷ reference.",
          explain: "1 − 0.12 ÷ 0.24 = 1 − 0.5 = 0.5: the forecaster removes half of the error that climatology leaves.",
        },
      ],
      quiz: [
        {
          q: "The forecast for your town says '60 % chance of rain tomorrow'. What does that mean?",
          choices: [
            "It will rain for 60 % of the day",
            "60 % of the region will get rain",
            "On days with this forecast, measurable rain falls at a given spot about 6 times in 10",
            "There will be 60 % more rain than usual",
          ],
          answer: 2,
          explain:
            "A probability of precipitation is the chance of at least a small measurable amount at a point, over the stated period.",
        },
        {
          q: "A forecast said 20 % and it rained. Was the forecast wrong?",
          choices: [
            "Not necessarily: a 20 % forecast should be followed by rain on about one day in five",
            "Yes, always",
            "Yes, unless the rain was light",
            "No, because rain cannot be forecast",
          ],
          answer: 0,
          explain:
            "Single probability forecasts cannot be right or wrong. Only over many cases can you check whether the 20 % days really saw rain about 20 % of the time.",
        },
        {
          q: "A forecaster who always says the long-term average '30 %' is…",
          choices: [
            "unreliable and without skill",
            "the best possible forecaster",
            "unreliable but skilful",
            "reliable, but without skill compared with climatology",
          ],
          answer: 3,
          explain:
            "Over a long period it rains on 30 % of those days, so the forecast is reliable — but it never distinguishes wet days from dry ones, so it has no skill.",
        },
        {
          q: "Why is 'same as today' (persistence) a useful benchmark?",
          choices: [
            "It is the official forecast method",
            "Weather often lasts for days, so it is hard to beat a short time ahead, and a forecast that cannot beat it adds nothing",
            "It is always correct in summer",
            "It is what computer models do",
          ],
          answer: 1,
          explain:
            "Persistence needs no skill at all. If your forecast cannot beat it, the meteorology added no value.",
        },
        {
          q: "What does a Brier skill score of 0 mean?",
          choices: [
            "A perfect forecast",
            "A forecast worse than the reference",
            "A forecast with no rain",
            "A forecast no better than the reference forecast",
          ],
          answer: 3,
          explain: "Skill = 1 − BS ÷ BS(reference). Equal scores give 0; better than the reference is positive, worse is negative.",
        },
      ],
    },
  ],
};
