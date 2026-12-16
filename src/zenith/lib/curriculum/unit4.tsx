import type { UnitModule } from "./types";
import { PlanetariumLab, RefractorLab } from "@/zenith/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "The Domes",
    track: "advanced",
    blurb:
      "Three domes crown the building. Under the eastern one stands a refracting telescope that the public may look through; under the large central one a projector puts the whole sky on the ceiling.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "the-zeiss-refractor",
      unitId: "u4",
      title: "The Telescope in the East Dome",
      subtitle:
        "A lens 305 mm across on a mount that follows the stars. What a tilted axis and a clock drive do, what magnification gains and costs, and why the air sets the limit on most nights.",
      buildsOn: ["telescopes", "sky-paths-and-seasons"],
      seeAlso: [
        { course: "orbit", slug: "telescopes", label: { en: "Orbit: Telescopes", de: "Orbit: Teleskope" } },
        { course: "vector", slug: "lenses", label: { en: "Vector: Lenses", de: "Vector: Linsen" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing under the east dome</h2>
          <p>
            The eastern dome on the roof holds a refracting telescope by Zeiss with a lens of 12
            inches, 305 mm. It has been there since the building opened in 1935, and it was put there
            for the public: on clear evenings visitors may look through it free of charge. Several
            million people have done so; our source calls it the most looked-through telescope in the
            world. Check the observatory&apos;s own website for whether and when it is open before
            you plan a visit.
          </p>
          <p>
            The aperture is the only number of the real instrument that we use. The focal length and
            the eyepieces in the lab are <strong>our model</strong>.
          </p>

          <h2>An axis that points at the pole</h2>
          <p>
            The sky turns about the celestial pole. A telescope mount with one axis aimed at that
            pole, the <strong>polar axis</strong>, can follow any star by turning about this axis
            alone, at a steady one turn per day. Such a mount is called <strong>equatorial</strong>.
            The polar axis is tilted against the ground by the latitude of the place: 34° in Los
            Angeles. The second axis, at a right angle to it, sets the declination and then stays
            fixed.
          </p>
          <p>
            A <strong>clock drive</strong> turns the polar axis at the rate of the sky, 15° an hour.
            Without it the Earth&apos;s rotation carries every target out of view. At the celestial
            equator the sky drifts by 15 arcseconds every second of time. In an eyepiece that shows
            a quarter of a degree, a planet crosses the whole field in a minute.
          </p>

          <h2>Magnification and field</h2>
          <div className="formula">
            magnification = focal length of the objective ÷ focal length of the eyepiece
            <span className="note">true field of view ≈ apparent field of the eyepiece ÷ magnification</span>
          </div>
          <p>
            Changing the eyepiece changes the magnification. A higher power shows a smaller piece of
            sky, spreads the same light over a larger picture and so makes it dimmer, and enlarges
            every tremor of the mount and the air along with the target.
          </p>

          <h2>Two limits on detail</h2>
          <p>
            The first limit is the lens: diffraction blurs every star into a tiny disc. For a 305 mm
            aperture the finest detail is about 0.45 arcseconds. The second limit is the air. Warm
            and cold parcels of air bend the light this way and that, so that the picture shimmers:
            astronomers call this the <strong>seeing</strong>. On an ordinary night it blurs
            everything to 1–3 arcseconds, several times worse than the lens allows. More
            magnification then only shows a bigger blur.
          </p>
          <p>
            This is why observatories were built on mountains, and why a telescope in a city is used
            for the Moon, the planets and double stars: targets bright enough to defy the lit sky.
            Jupiter is about 40 arcseconds across, Saturn with its rings about the same, the Moon
            1,800.
          </p>
        </>
      ),
      lab: {
        title: "At the Eyepiece",
        intro: (
          <>
            <p>
              On the left is our model refractor on its mount; on the right the view in the eyepiece.
              The targets are drawings, not photographs.
            </p>
            <ul>
              <li>Switch the clock drive off. How long does Saturn stay in view with the 25 mm eyepiece, and with the 6 mm one?</li>
              <li>Bring a drifting target back with the slow motions. Which of the two axes do you need?</li>
              <li>Split the double star: which eyepiece, and how steady must the air be?</li>
              <li>Set the seeing to 3 arcseconds. Does a shorter eyepiece still show more?</li>
            </ul>
          </>
        ),
        Component: RefractorLab,
      },
      quiz: [
        {
          q: "Where does the polar axis of an equatorial mount point?",
          choices: [
            "Straight up at the zenith",
            "At the celestial pole",
            "At the Moon",
            "Due south at the horizon",
          ],
          answer: 1,
          explain: "It is parallel to the Earth's axis, so one steady turn about it follows the sky.",
        },
        {
          q: "What does the clock drive do?",
          choices: [
            "It turns the telescope at the rate of the sky so that the target stays in view",
            "It opens the dome at sunset",
            "It focuses the eyepiece",
            "It tells the observer the exact time so that each observation can be written down",
          ],
          answer: 0,
          explain: "The Earth turns 15° an hour. The drive turns the polar axis the other way at the same rate.",
        },
        {
          q: "A telescope with a focal length of 5,000 mm is used with a 25 mm eyepiece. What is the magnification?",
          choices: ["25×", "125×", "500×", "200×"],
          answer: 3,
          explain: "5,000 ÷ 25 = 200.",
        },
        {
          q: "What is meant by 'seeing'?",
          choices: [
            "The sharpness of the observer's eye",
            "The brightness of the city lights below the observatory",
            "The blurring and shimmering caused by unsteady air",
            "The size of the field of view",
          ],
          answer: 2,
          explain: "Parcels of air at different temperatures bend the light irregularly. On most nights this limits the detail.",
        },
        {
          q: "You change to an eyepiece with half the focal length. What happens?",
          choices: [
            "Twice the magnification and twice the field",
            "The same picture, only brighter",
            "Half the magnification and a much sharper picture as well",
            "Twice the magnification and half the field of view",
          ],
          answer: 3,
          explain: "Magnification doubles; the same eyepiece field is spread over half the angle of sky, and the picture gets dimmer.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-planetarium",
      unitId: "u4",
      title: "The Planetarium",
      subtitle:
        "A machine in the middle of a round room projects the stars onto the dome, for any place, any hour and any century. What it has to model, and what the sky does over 26,000 years.",
      buildsOn: ["sky-paths-and-seasons", "the-rotunda-ceiling"],
      seeAlso: [
        { course: "orbit", slug: "celestial-sphere", label: { en: "Orbit: The Celestial Sphere", de: "Orbit: Die Himmelskugel" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing under the central dome</h2>
          <p>
            The large dome in the middle of the building is the planetarium, part of the plan from
            the start: when it opened in 1935 it was the third in the United States. In the Second
            World War pilots learned to navigate by the stars here, and in the 1960s Apollo
            astronauts trained under the same dome for the first flights to the Moon.
          </p>
          <p>
            The star projector at the centre is made by Zeiss. A Mark IV was installed in 1964; in 2006 a Mark IX Universarium took its place. The older machine
            is on show in the underground part of the building, which we reach in the last unit.
          </p>

          <h2>A sky machine</h2>
          <p>
            A classical planetarium projector carries its stars in a ball studded with many lenses (in the older Zeiss machines two balls, one for each half of the sky), each lens throwing one patch of the star field onto the dome from the inside. Because the stars keep their places relative to each other, three slow turns of the whole star projector reproduce every
            motion of the starry sky:
          </p>
          <ul>
            <li><strong>Daily motion</strong>: one turn about the polar axis makes the stars rise and set.</li>
            <li><strong>Latitude</strong>: tilting that axis raises or lowers the celestial pole, as if you travelled north or south.</li>
            <li><strong>Precession</strong>: a turn about the pole of the ecliptic moves the celestial pole among the stars, as the wobble of the Earth&apos;s axis does in 25,800 years.</li>
          </ul>
          <p>
            Sun, Moon and planets move among the stars and need projectors of their own.
          </p>

          <h2>Which stars are up?</h2>
          <p>
            The stars return to the same place after 23 hours 56 minutes, four minutes less than a
            day, because the Earth has moved on along its orbit in the meantime. Every star therefore
            rises four minutes earlier each night, two hours earlier each month, and after a year the
            cycle closes. That is why Orion is a winter constellation and the Summer Triangle a
            summer one: the Sun stands in front of each of them for part of the year.
          </p>

          <h2>The pole star is temporary</h2>
          <p>
            Today the north celestial pole lies less than one degree from Polaris. Precession carries
            it round a circle of radius 23.4° in the sky. When the pyramids were built, the star
            Thuban in Draco marked the pole. In about 12,000 years brilliant Vega will stand about five degrees from it. The same motion has shifted the signs of the zodiac against the
            constellations since antiquity, as you saw on the rotunda ceiling.
          </p>
          <div className="callout note">
            <span className="co-title">What the lab leaves out</span>
            <p>
              Our dome shows 42 bright stars at rounded positions. Over thousands of years the stars
              also drift on their own, which the lab ignores; for the brightest stars and the times
              shown the pattern stays recognisable.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Sky on the Dome",
        intro: (
          <>
            <p>
              The left panel is the dome seen from below, with the horizon as its rim; the right one
              looks at the sky above one horizon. Set the latitude, the date, the time, and the
              century.
            </p>
            <ul>
              <li>Find Polaris. How high is it at latitude 34°, at 60°, at the equator?</li>
              <li>Hold the time at 22:00 and go through the months. When is Orion in the evening sky?</li>
              <li>Let the night run. Which stars never set?</li>
              <li>Turn precession forward and back. Which bright star is nearest the pole 12,000 years from now, and 4,700 years ago?</li>
            </ul>
          </>
        ),
        Component: PlanetariumLab,
      },
      quiz: [
        {
          q: "How does a planetarium show the sky of a different latitude?",
          choices: [
            "By swapping the star plates",
            "By moving the audience",
            "By tilting the axis about which the star field turns",
            "By dimming the stars near the horizon and brightening those overhead",
          ],
          answer: 2,
          explain: "The height of the celestial pole equals the latitude. Tilt the axis and the whole sky follows.",
        },
        {
          q: "By how much earlier does a star rise from one night to the next?",
          choices: ["About 4 minutes", "About 50 minutes", "About 1 hour", "Not at all"],
          answer: 0,
          explain: "The stars come round in 23 h 56 min. The four minutes add up to two hours a month and a full day in a year.",
        },
        {
          q: "Why can Orion not be seen in the evening sky all year round?",
          choices: [
            "Because Orion moves around the Sun",
            "Because for part of the year the Sun stands in that direction and Orion is up by day",
            "Because Orion's stars switch off in summer",
            "Because the Moon passes in front of Orion and hides it from view for about half of every year",
          ],
          answer: 1,
          explain: "As the Earth goes round the Sun, the night side looks out in a different direction each season.",
        },
        {
          q: "What is precession?",
          choices: [
            "The daily turning of the Earth",
            "The yearly path of the Sun through the twelve constellations of the zodiac",
            "The shimmering of the stars",
            "A slow wobble of the Earth's axis with a period of about 26,000 years",
          ],
          answer: 3,
          explain: "The axis keeps its tilt but swings round like that of a spinning top, once in 25,800 years.",
        },
        {
          q: "Which bright star will be near the north celestial pole in about 12,000 years?",
          choices: ["Sirius", "Betelgeuse", "Vega", "Antares"],
          answer: 2,
          explain: "The pole's circle passes about five degrees from Vega. Polaris is the pole star only for our era.",
        },
      ],
    },
  ],
};
