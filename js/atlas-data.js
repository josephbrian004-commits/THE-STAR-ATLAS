
/* =========================================================
   THE STAR ATLAS — EDUCATIONAL CONTENT DATABASE
   ========================================================= */

window.ATLAS_DATA = {
  planets: {
    mercury: {
      name: "Mercury",
      category: "Terrestrial planet",
      subtitle: "The smallest planet and the closest to the Sun",
      overview: `Mercury is the smallest planet in the Solar System and the closest planet to the Sun. It has a heavily cratered surface, a large metallic core and an extremely thin exosphere. Because it has almost no substantial atmosphere to retain heat, its surface experiences enormous temperature changes.`,
      sections: [
        {
          title: "Physical characteristics",
          text: `Mercury is a rocky world with a large iron-rich core. Its surface contains impact craters, ancient volcanic plains, cliffs and enormous basins. The Caloris Basin is one of its most prominent impact features.`
        },
        {
          title: "Atmosphere and temperature",
          text: `Mercury does not have a thick atmosphere like Earth. Instead, it has an extremely thin exosphere containing atoms released from its surface and supplied by the solar environment. Sunlit regions become extremely hot, while permanently shadowed polar craters can preserve water ice.`
        },
        {
          title: "Rotation and orbit",
          text: `Mercury completes one orbit around the Sun in about 88 Earth days. It rotates slowly and is locked in a 3:2 spin-orbit resonance: it rotates three times for every two orbits around the Sun.`
        },
        {
          title: "Exploration",
          text: `NASA's Mariner 10 mission made the first close-up observations of Mercury. NASA's MESSENGER spacecraft later orbited the planet and transformed our understanding of its geology, composition and magnetic field. The BepiColombo mission is a joint European-Japanese mission studying Mercury.`
        }
      ],
      fact: "Mercury has water ice in some permanently shadowed polar craters despite being the closest planet to the Sun.",
      sources: ["NASA Solar System Exploration", "ESA BepiColombo"]
    },

    venus: {
      name: "Venus",
      category: "Terrestrial planet",
      subtitle: "The hottest planet in the Solar System",
      overview: `Venus is similar to Earth in size but has an extremely different surface environment. Its dense carbon dioxide atmosphere and powerful greenhouse effect produce surface temperatures hot enough to melt lead. Thick clouds of sulfuric acid obscure the surface in visible light.`,
      sections: [
        {
          title: "A runaway greenhouse environment",
          text: `Venus has an atmosphere dominated by carbon dioxide. The atmosphere traps heat very effectively, creating a surface temperature of roughly 465 degrees Celsius. Its high atmospheric pressure is around 92 times Earth's sea-level pressure.`
        },
        {
          title: "Surface and geology",
          text: `Radar observations reveal mountains, volcanic plains, impact craters and evidence of extensive volcanic activity. Venus has no Earth-like global plate tectonic system, although its crust and interior remain active subjects of research.`
        },
        {
          title: "Rotation",
          text: `Venus rotates very slowly and in the opposite direction to most planets. This is called retrograde rotation. One Venusian rotation takes longer than one Venusian orbit around the Sun.`
        },
        {
          title: "Exploration",
          text: `The Soviet Venera missions achieved the first successful landings on Venus. NASA's Magellan spacecraft mapped much of the surface using radar. Future missions are planned to investigate Venus's atmosphere, geology and possible volcanic activity.`
        }
      ],
      fact: "Venus is hotter than Mercury even though Mercury is closer to the Sun.",
      sources: ["NASA Solar System Exploration", "ESA Venus Express"]
    },

    earth: {
      name: "Earth",
      category: "Terrestrial planet",
      subtitle: "Our home planet",
      overview: `Earth is the third planet from the Sun and the only world currently known to support life. Its liquid-water oceans, atmosphere, magnetic field, active geology and complex climate system create a remarkable planetary environment.`,
      sections: [
        {
          title: "The structure of Earth",
          text: `Earth has a crust, mantle and core. Its outer core is liquid and helps generate the global magnetic field. Its inner core is solid. Heat escaping from the interior drives mantle convection and contributes to geological activity.`
        },
        {
          title: "Atmosphere and oceans",
          text: `Earth's atmosphere is mainly nitrogen and oxygen. It regulates temperature, provides gases essential to many organisms and helps protect the surface from harmful radiation. Oceans cover about 71 percent of Earth's surface.`
        },
        {
          title: "The water cycle",
          text: `Water moves through evaporation, condensation, precipitation, infiltration and runoff. Solar energy and gravity drive this continuous circulation through the atmosphere, land and oceans.`
        },
        {
          title: "Earth's Moon",
          text: `The Moon influences ocean tides and stabilises variations in Earth's axial orientation over long timescales. Its surface preserves a record of impacts and geological history.`
        }
      ],
      fact: "Earth is not a perfect sphere. Its rotation makes it slightly wider around the equator than from pole to pole.",
      sources: ["NASA Earth Observatory", "NASA Solar System Exploration"]
    },

    mars: {
      name: "Mars",
      category: "Terrestrial planet",
      subtitle: "The red planet",
      overview: `Mars is a cold desert planet with a thin carbon dioxide atmosphere. Its reddish colour comes largely from iron-bearing minerals that have oxidised at the surface. Geological evidence shows that liquid water flowed across parts of ancient Mars.`,
      sections: [
        {
          title: "The surface",
          text: `Mars contains impact craters, ancient river valleys, polar ice caps, enormous volcanoes and deep canyons. Olympus Mons is the largest known volcano in the Solar System. Valles Marineris is a vast canyon system.`
        },
        {
          title: "Water on Mars",
          text: `Orbital observations and rover investigations reveal water ice, hydrated minerals and landforms shaped by ancient flowing water. Scientists investigate whether ancient Mars once had environments suitable for microbial life.`
        },
        {
          title: "Atmosphere and weather",
          text: `Mars has a thin atmosphere composed mainly of carbon dioxide. It experiences dust storms, seasonal changes in polar ice and clouds. Its thin atmosphere cannot retain heat as effectively as Earth's.`
        },
        {
          title: "Robotic exploration",
          text: `Orbiters, landers and rovers have studied Mars. Missions such as Viking, Mars Pathfinder, Spirit, Opportunity, Curiosity and Perseverance have investigated its geology, climate and potential habitability.`
        }
      ],
      fact: "Mars has a volcano called Olympus Mons that rises roughly 22 kilometres above its surrounding plains.",
      sources: ["NASA Mars Exploration", "ESA Mars Express"]
    },

    jupiter: {
      name: "Jupiter",
      category: "Gas giant",
      subtitle: "The largest planet in our Solar System",
      overview: `Jupiter is a giant planet made primarily of hydrogen and helium. It has no solid surface like Earth. Its atmosphere contains enormous cloud systems, powerful winds and long-lasting storms, including the Great Red Spot.`,
      sections: [
        {
          title: "Atmosphere and storms",
          text: `Jupiter's visible clouds form bands and zones driven by powerful atmospheric circulation. The Great Red Spot is a giant storm that has been observed for centuries, although its size and appearance change over time.`
        },
        {
          title: "Interior",
          text: `Jupiter's interior is dominated by hydrogen and helium under extreme pressure. Deep inside, hydrogen is thought to behave as an electrically conducting metallic fluid. This helps generate the planet's powerful magnetic field.`
        },
        {
          title: "The Galilean moons",
          text: `Io is volcanically active. Europa has an icy crust and strong evidence for a subsurface ocean. Ganymede is the largest moon in the Solar System and has its own magnetic field. Callisto has an ancient, heavily cratered surface.`
        },
        {
          title: "Exploration",
          text: `NASA's Juno spacecraft studies Jupiter's gravity, magnetic field, atmosphere and interior. The European Space Agency's JUICE mission is investigating Jupiter's icy moons.`
        }
      ],
      fact: "Jupiter's moon Ganymede is larger in diameter than the planet Mercury.",
      sources: ["NASA Juno", "ESA JUICE"]
    },

    saturn: {
      name: "Saturn",
      category: "Gas giant",
      subtitle: "The ringed giant",
      overview: `Saturn is the second-largest planet in the Solar System. It is a hydrogen-helium gas giant famous for its extensive ring system, which is made primarily of water-ice particles mixed with rocky material and dust.`,
      sections: [
        {
          title: "The rings",
          text: `Saturn's rings are divided into major sections and smaller structures. The particles range from tiny grains to much larger pieces. The rings are extraordinarily wide but comparatively thin.`
        },
        {
          title: "Atmosphere",
          text: `Saturn has cloud bands, high-speed winds and powerful storms. A remarkable hexagonal atmospheric pattern surrounds its north polar region.`
        },
        {
          title: "Titan",
          text: `Titan has a thick nitrogen-rich atmosphere and lakes and seas of liquid methane and ethane on its surface. It also has an active cycle of hydrocarbons that resembles aspects of Earth's water cycle.`
        },
        {
          title: "Enceladus",
          text: `Enceladus ejects plumes of water-rich material from fractures near its south pole. Observations indicate a global subsurface ocean, making it an important target in the study of potentially habitable environments.`
        },
        {
          title: "Exploration",
          text: `NASA's Cassini spacecraft spent more than a decade studying Saturn, its rings and its moons. The Huygens probe descended through Titan's atmosphere and reached its surface.`
        }
      ],
      fact: "Saturn's average density is lower than that of liquid water, although this does not mean a real Saturn-sized floating experiment would be possible.",
      sources: ["NASA Cassini", "NASA Solar System Exploration"]
    },

    uranus: {
      name: "Uranus",
      category: "Ice giant",
      subtitle: "The planet that rotates on its side",
      overview: `Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere. Its extreme axial tilt gives it unusual seasons, with each pole experiencing long periods of sunlight and darkness.`,
      sections: [
        {
          title: "An unusual rotation",
          text: `Uranus has an axial tilt of about 98 degrees. It effectively rotates on its side relative to its orbital plane. Scientists investigate whether a major ancient collision or several interactions contributed to this orientation.`
        },
        {
          title: "Atmosphere and interior",
          text: `Uranus contains hydrogen, helium and methane in its atmosphere. Its interior is rich in water, ammonia and methane under extreme pressure and temperature, although the exact internal structure remains uncertain.`
        },
        {
          title: "Rings and moons",
          text: `Uranus has a faint ring system and numerous known moons. Many of its moons are named after characters from the works of William Shakespeare and Alexander Pope.`
        },
        {
          title: "Exploration",
          text: `Voyager 2 made the only close flyby of Uranus in 1986. Astronomers continue to study the planet using telescopes and are interested in future dedicated missions.`
        }
      ],
      fact: "Uranus's extreme axial tilt produces unusual seasonal patterns lasting decades.",
      sources: ["NASA Solar System Exploration", "NASA Voyager"]
    },

    neptune: {
      name: "Neptune",
      category: "Ice giant",
      subtitle: "The distant blue world",
      overview: `Neptune is the eighth planet from the Sun. It is an ice giant with a dynamic atmosphere, fast winds, storms and a deep blue appearance. Its large moon Triton follows a retrograde orbit and may have originated in the Kuiper Belt.`,
      sections: [
        {
          title: "Atmosphere",
          text: `Neptune's atmosphere contains hydrogen, helium and methane. Its weather includes powerful winds and large storm systems. The exact causes of its intense atmospheric activity are still studied.`
        },
        {
          title: "Triton",
          text: `Triton is Neptune's largest moon. Its retrograde orbit suggests it may have been captured by Neptune's gravity. It has a very cold surface and evidence of nitrogen-rich geyser-like plumes.`
        },
        {
          title: "Rings",
          text: `Neptune has a faint ring system containing dust and small particles. Some ring regions form arcs, where material is concentrated rather than distributed evenly around the planet.`
        },
        {
          title: "Discovery",
          text: `Neptune was discovered in 1846 after mathematical predictions based on irregularities in Uranus's orbit guided astronomers toward its location. Voyager 2 later made a close flyby in 1989.`
        }
      ],
      fact: "Neptune was discovered with the help of mathematical predictions about its gravitational influence on Uranus.",
      sources: ["NASA Solar System Exploration", "NASA Voyager"]
    }
  },

  topics: {
    "cosmic-scale": {
      name: "The Observable Universe",
      category: "Cosmology",
      overview: `The observable universe is the region of the universe from which information, carried by light and other signals, has had time to reach us since the early universe. It is not necessarily the entire universe. Because space itself expands, the present-day distance to the observable universe's edge is much greater than 13.8 billion light-years.`,
      sections: [
        {
          title: "What does observable mean?",
          text: `Astronomers can observe only regions whose signals have had enough time to reach Earth. The limit is related to the age and expansion history of the universe.`
        },
        {
          title: "The cosmic horizon",
          text: `A cosmic horizon is a boundary related to what information can reach an observer. It is not a physical wall or edge of space.`
        },
        {
          title: "The scale of space",
          text: `Astronomers use astronomical units for Solar System distances, light-years for stellar distances and parsecs for many professional measurements. One parsec is approximately 3.26 light-years.`
        },
        {
          title: "Why distance is difficult",
          text: `In an expanding universe, the distance between faraway galaxies can change while light travels. Astronomers therefore distinguish different definitions of distance, including light-travel distance and present-day proper distance.`
        }
      ],
      fact: "The observable universe is estimated to be about 93 billion light-years across in present-day comoving-distance terms.",
      sources: ["NASA", "ESA Planck mission"]
    },

    stars: {
      name: "The Life of Stars",
      category: "Stellar astrophysics",
      overview: `Stars form when gravity compresses cold clouds of gas and dust. Their evolution depends strongly on mass. Nuclear fusion releases energy in stellar interiors, while gravity pulls inward. The balance between internal pressure and gravity shapes much of a star's life.`,
      sections: [
        {
          title: "Stellar nurseries",
          text: `Molecular clouds contain cold gas and dust. Dense regions can collapse under gravity, producing protostars surrounded by disks of material.`
        },
        {
          title: "Nuclear fusion",
          text: `In the Sun and other main-sequence stars, hydrogen nuclei combine to form helium through nuclear reactions. A small amount of mass is converted into energy according to Einstein's mass-energy relation.`
        },
        {
          title: "The giant stage",
          text: `When core hydrogen becomes depleted, the internal structure changes. The outer layers may expand and cool, producing a red giant or, for more massive stars, a supergiant.`
        },
        {
          title: "Stellar remnants",
          text: `Lower- and intermediate-mass stars can leave white dwarfs. Massive stellar cores may collapse to form neutron stars or black holes.`
        }
      ],
      fact: "The elements in our bodies were produced through a variety of cosmic processes, including stellar fusion and explosive stellar events.",
      sources: ["NASA", "European Southern Observatory"]
    },

    nebulae: {
      name: "Nebulae",
      category: "Interstellar medium",
      overview: `Nebulae are interstellar clouds of gas, dust or both. Some are regions where stars form. Others are material expelled by dying stars. Their appearance depends on composition, density, temperature and illumination.`,
      sections: [
        {
          title: "Emission nebulae",
          text: `Emission nebulae glow when energetic radiation excites atoms in the gas. Hydrogen is often responsible for prominent red emission.`
        },
        {
          title: "Reflection nebulae",
          text: `Reflection nebulae shine by scattering light from nearby stars. Dust scatters shorter wavelengths more effectively, often giving these nebulae a blue appearance.`
        },
        {
          title: "Dark nebulae",
          text: `Dark nebulae contain enough dust to block visible light from objects behind them. Infrared observations can reveal structures hidden inside the dust.`
        },
        {
          title: "Planetary nebulae",
          text: `Planetary nebulae form when certain evolved stars expel their outer layers. Despite their name, they are not related to planets.`
        }
      ],
      fact: "The name planetary nebula comes from their round appearance through early telescopes, not from any connection to planets.",
      sources: ["NASA", "ESA"]
    },

    "black-holes": {
      name: "Black Holes",
      category: "Relativistic astrophysics",
      overview: `Black holes are regions of spacetime where gravity is so strong that the event horizon marks a boundary beyond which escape to the outside is impossible. They are predicted by general relativity and supported by a growing body of observational evidence.`,
      sections: [
        {
          title: "How black holes form",
          text: `Some black holes form when the cores of massive stars collapse. Other black holes, including supermassive ones, have grown through complex processes over cosmic history.`
        },
        {
          title: "The event horizon",
          text: `The event horizon is not a solid surface. It is a causal boundary. Once something passes inside, no signal from it can reach distant observers outside the horizon.`
        },
        {
          title: "Accretion disks",
          text: `Gas and dust orbiting near a black hole can form an accretion disk. Friction and gravitational energy heat the material, which can emit intense radiation.`
        },
        {
          title: "Observing black holes",
          text: `Scientists study black holes through their effects on nearby stars and gas, high-energy radiation, gravitational waves and images of the bright emission surrounding their shadows.`
        },
        {
          title: "The information puzzle",
          text: `The black hole information problem asks how information is preserved in a theory combining quantum mechanics and gravity. It remains an active area of theoretical physics.`
        }
      ],
      fact: "The Event Horizon Telescope produced the first image of a black hole's shadow in 2019, showing the central object in galaxy M87.",
      sources: ["Event Horizon Telescope", "NASA"]
    },

    galaxies: {
      name: "Galaxies",
      category: "Extragalactic astronomy",
      overview: `Galaxies are gravitationally bound systems of stars, stellar remnants, gas, dust and dark matter. They range from small dwarf galaxies to enormous systems containing vast numbers of stars.`,
      sections: [
        {
          title: "Spiral galaxies",
          text: `Spiral galaxies have flattened disks and spiral structures. Their disks often contain gas, dust and young stars, while central bulges can contain older stellar populations.`
        },
        {
          title: "Elliptical galaxies",
          text: `Elliptical galaxies range from nearly spherical to elongated shapes. Many contain older stellar populations and relatively little cold gas for new star formation.`
        },
        {
          title: "Irregular galaxies",
          text: `Irregular galaxies lack a clear spiral or elliptical structure. Interactions, mergers and internal processes can influence their shapes.`
        },
        {
          title: "Galactic evolution",
          text: `Galaxies grow and change through star formation, gas inflow, stellar feedback, gravitational interactions and mergers.`
        }
      ],
      fact: "The Milky Way and Andromeda are members of the Local Group of galaxies.",
      sources: ["NASA", "ESA"]
    },

    exoplanets: {
      name: "Exoplanets",
      category: "Planetary astronomy",
      overview: `Exoplanets are planets beyond our Solar System. They orbit other stars or, in some cases, may travel through space without a host star. Their observed variety has transformed planetary science.`,
      sections: [
        {
          title: "Transit method",
          text: `When a planet crosses in front of its star from our viewpoint, it blocks a small fraction of starlight. Repeated brightness dips can reveal the planet's orbital period and help estimate its size.`
        },
        {
          title: "Radial velocity",
          text: `A planet's gravity causes its host star to move slightly. Astronomers can detect this motion through changes in the star's spectrum caused by the Doppler effect.`
        },
        {
          title: "Direct imaging",
          text: `Direct imaging attempts to observe a planet's own light while suppressing the glare of its much brighter host star. It is especially useful for some young, hot, widely separated planets.`
        },
        {
          title: "Habitability",
          text: `The habitable zone describes orbital distances where liquid water might exist on a planet's surface under suitable atmospheric conditions. Being in the habitable zone does not prove that a planet has life.`
        }
      ],
      fact: "A planet's presence in the habitable zone does not establish that it is inhabited.",
      sources: ["NASA Exoplanet Exploration", "ESA"]
    },

    constellations: {
      name: "Constellations",
      category: "Observational astronomy",
      overview: `Constellations are defined regions of the celestial sphere. People across different cultures have developed star patterns and stories, while modern astronomy uses standard boundaries to organise the sky.`,
      sections: [
        {
          title: "The 88 constellations",
          text: `The International Astronomical Union recognises 88 constellations covering the entire celestial sphere. These boundaries help astronomers describe the locations of objects.`
        },
        {
          title: "Patterns and distance",
          text: `Stars that appear close together in a constellation may be at very different distances from Earth. Their pattern is a viewing perspective rather than a physical grouping.`
        },
        {
          title: "Navigation",
          text: `Stars have helped people navigate for thousands of years. Polaris, for example, lies close to the north celestial pole and can help observers locate north in the Northern Hemisphere.`
        },
        {
          title: "Cultural astronomy",
          text: `Different communities have interpreted the night sky in different ways. Their star knowledge has supported navigation, seasonal calendars, agriculture and storytelling.`
        }
      ],
      fact: "The familiar Big Dipper is an asterism within Ursa Major, not a separate official constellation.",
      sources: ["International Astronomical Union", "NASA"]
    },

    "neutron-stars": {
      name: "Neutron Stars",
      category: "Compact objects",
      overview: `Neutron stars are extremely dense stellar remnants that can form after the core collapse of a massive star. They contain matter under conditions that cannot be reproduced in ordinary laboratories.`,
      sections: [
        {
          title: "Formation",
          text: `When a massive stellar core collapses, matter becomes compressed to extraordinary densities. If the remnant does not collapse into a black hole, a neutron star may remain.`
        },
        {
          title: "Pulsars",
          text: `Some neutron stars emit beams of radiation from their magnetic poles. As the star rotates, these beams can sweep across Earth, producing regular pulses that astronomers detect.`
        },
        {
          title: "Magnetars",
          text: `Magnetars are neutron stars with exceptionally powerful magnetic fields. They can produce energetic bursts and other high-energy activity.`
        },
        {
          title: "Gravitational waves",
          text: `The merger of two neutron stars can produce gravitational waves and electromagnetic signals. Such events provide information about dense matter and the creation of heavy elements.`
        }
      ],
      fact: "The first detection of gravitational waves from a neutron-star merger in 2017 was accompanied by observations across the electromagnetic spectrum.",
      sources: ["LIGO Scientific Collaboration", "NASA"]
    }
  },

  extraFacts: [
    "The cosmic microwave background is relic radiation from the early universe, released when the universe became transparent to light.",
    "A parsec is approximately 3.26 light-years.",
    "The Sun's energy is produced mainly by nuclear fusion in its core.",
    "The Milky Way is a barred spiral galaxy.",
    "A comet's tail generally points away from the Sun because of solar radiation and the solar wind.",
    "The Moon is slowly moving away from Earth at an average rate of a few centimetres per year.",
    "Some stars orbit one another in binary or multiple-star systems.",
    "A supernova can briefly become extraordinarily luminous compared with its host galaxy.",
    "The James Webb Space Telescope observes primarily infrared light.",
    "The first human-made object to reach interstellar space was Voyager 1, according to NASA's mission tracking."
  ],

  quiz: [
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Mercury", "Mars", "Earth"],
      answer: "Mercury",
      explanation: "Mercury is the innermost planet in the Solar System."
    },
    {
      question: "What is a light-year?",
      options: ["A time period", "A star's age", "A distance", "A telescope"],
      answer: "A distance",
      explanation: "A light-year is the distance light travels in one year."
    },
    {
      question: "Which planet is famous for its extensive ring system?",
      options: ["Mars", "Saturn", "Mercury", "Venus"],
      answer: "Saturn",
      explanation: "Saturn has the Solar System's most prominent and extensive ring system."
    },
    {
      question: "What powers the Sun?",
      options: ["Combustion", "Nuclear fusion", "Electricity", "Chemical reactions"],
      answer: "Nuclear fusion",
      explanation: "The Sun generates energy mainly by fusing hydrogen into helium."
    },
    {
      question: "What is the boundary of a black hole called?",
      options: ["Solar boundary", "Event horizon", "Light ring", "Gravity wall"],
      answer: "Event horizon",
      explanation: "The event horizon marks the boundary beyond which escape to the outside is impossible."
    },
    {
      question: "Which is the largest moon in the Solar System?",
      options: ["Titan", "Europa", "Ganymede", "The Moon"],
      answer: "Ganymede",
      explanation: "Ganymede, which orbits Jupiter, is the largest known moon in the Solar System."
    },
    {
      question: "What kind of object is the Milky Way?",
      options: ["A planet", "A spiral galaxy", "A nebula", "A star cluster"],
      answer: "A spiral galaxy",
      explanation: "The Milky Way is a barred spiral galaxy."
    },
    {
      question: "What is a pulsar?",
      options: ["A comet", "A type of nebula", "A rotating neutron star producing observed pulses", "A dwarf planet"],
      answer: "A rotating neutron star producing observed pulses",
      explanation: "Pulsars are neutron stars whose radiation beams can sweep past Earth as they rotate."
    }
  ]
};
