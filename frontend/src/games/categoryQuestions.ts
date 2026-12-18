export type CategoryQuestion = {
  prompt: string;
  image: { src: string; alt: string; width: number; height: number };
  choices: readonly [string, string, string, string];
  answer: string;
  explanation?: string;
  credit: {
    name: string;
    source: string;
    license: string;
    licenseUrl?: string;
    badge?: string;
    legalCodeUrl?: string;
    changes: string;
  };
};

// Public samples are separate from the questions and scores used by Classic.
export const categoryQuestions: Record<string, CategoryQuestion> = {
  "movie-quiz": {
    prompt: "Which movie is this?",
    image: {
      src: "/quiz-previews/movie.webp",
      alt: "A black-and-white moon with a human face and a capsule lodged in its eye.",
      width: 720,
      height: 480,
    },
    choices: ["Metropolis", "A Trip to the Moon", "Forbidden Planet", "Things to Come"],
    answer: "A Trip to the Moon",
    credit: {
      name: "Georges Méliès",
      source: "https://commons.wikimedia.org/wiki/File:A_Trip_to_the_Moon_(Le_Voyage_dans_la_Lune).jpg",
      license: "Public domain",
      changes: "Cropped and resized.",
    },
  },
  "tv-series-quiz": {
    prompt: "Which documentary series mapped dinosaur finds in Germany?",
    image: {
      src: "/quiz-previews/tv-series.webp",
      alt: "An animated striped dinosaur strides through a forest, with the ZDF logo in the corner.",
      width: 720,
      height: 405,
    },
    choices: ["Terra Nova", "Terra Xplore", "Terra X", "Terra Formars"],
    answer: "Terra X",
    explanation: "The ZDF clip traces this dinosaur’s fossils to northern Germany.",
    credit: {
      name: "ZDF/TerraX/Andreas Sommer/Martin Schaaf/Jochen Schmidt",
      source: "https://schule.zdf.de/video/dinosaurierspuren-in-deutschland-creative-commons-clip-100",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      badge: "/quiz-previews/cc-by.png",
      legalCodeUrl: "https://creativecommons.org/licenses/by/4.0/legalcode.de",
      changes: "Still extracted at 00:48.8, resized and converted to WebP.",
    },
  },
  "actress-quiz": {
    prompt: "Who is this actress?",
    image: {
      src: "/quiz-previews/actress.webp",
      alt: "A red-haired woman laughing on a dark stage.",
      width: 720,
      height: 480,
    },
    choices: ["Jessica Chastain", "Amy Adams", "Emma Stone", "Bryce Dallas Howard"],
    answer: "Emma Stone",
    credit: {
      name: "Raph_PH",
      source: "https://commons.wikimedia.org/wiki/File:Emma_Stone.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      changes: "Cropped and resized.",
    },
  },
  "actor-quiz": {
    prompt: "Who is this actor?",
    image: {
      src: "/quiz-previews/actor.webp",
      alt: "A gray-haired man speaking against a dark background.",
      width: 720,
      height: 480,
    },
    choices: ["Tom Hanks", "Kevin Costner", "Bill Murray", "Jeff Bridges"],
    answer: "Tom Hanks",
    credit: {
      name: "TomHanksPrincEdw031223 (11 of 41) by Raph_PH",
      source: "https://www.flickr.com/photos/raph_ph/53377660110/",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      changes: "Cropped and resized.",
    },
  },
};
