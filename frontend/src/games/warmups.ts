import { categoryQuestions, type CategoryQuestion as Photo } from "./categoryQuestions";

export type WarmupQuestion = Photo | (Pick<Photo, "prompt" | "choices" | "answer" | "explanation"> & {
  source?: string;
  clue?: string;
});

const portraits = (src: string, alt: string, width: number, height: number, name: string, source: string, version: string) => ({
  image: { src: "/quiz-previews/" + src + ".jpg", alt, width, height },
  credit: {
    name, source, license: "CC BY-SA " + version,
    licenseUrl: "https://creativecommons.org/licenses/by-sa/" + version + "/",
    changes: "As supplied by Wikimedia Commons.",
  },
});

export const faces = {
  actors: [
    categoryQuestions["actor-quiz"],
    {
      ...portraits("actor-2", "A bearded man in a dark shirt at a convention microphone.", 500, 761,
        "Gage Skidmore", "https://commons.wikimedia.org/wiki/File:Ben_Affleck_by_Gage_Skidmore.jpg", "3.0"),
      prompt: "Who’s at the microphone?",
      choices: ["Jon Hamm", "Ben Affleck", "Paul Rudd", "Matt Damon"],
      answer: "Ben Affleck",
      explanation: "This close-up comes from San Diego Comic-Con in 2015.",
    },
    {
      ...portraits("actor-3", "A man in a dark suit and gold tie holding up two fingers.", 459, 647,
        "Luke Ford / lukeford.net", "https://commons.wikimedia.org/wiki/File:Idris_Elba.jpg", "2.5"),
      prompt: "Can you name him in an older photo?",
      choices: ["Chiwetel Ejiofor", "David Oyelowo", "Mahershala Ali", "Idris Elba"],
      answer: "Idris Elba",
      explanation: "Luke Ford took this photograph in 2007.",
    },
  ],
  actresses: [
    categoryQuestions["actress-quiz"],
    {
      ...portraits("actress-2", "A red-haired panellist smiling beside a microphone.", 500, 333,
        "Gage Skidmore", "https://commons.wikimedia.org/wiki/File:Amy_Adams_speaking_at_the_2015_San_Diego_Comic-Con_International.jpg", "2.0"),
      prompt: "Another redhead. Who is at the panel?",
      choices: ["Emma Stone", "Isla Fisher", "Amy Adams", "Jessica Chastain"],
      answer: "Amy Adams",
      explanation: "The hair colour carried over from the first shot. The smile belongs to someone else.",
    },
    {
      ...portraits("actress-3", "A woman in a patterned green dress with braids swept into a high bun.", 500, 877,
        "Gage Skidmore", "https://commons.wikimedia.org/wiki/File:Lupita_Nyong%27o_by_Gage_Skidmore.jpg", "3.0"),
      prompt: "Who’s on this panel?",
      choices: ["Lupita Nyong’o", "Danai Gurira", "Letitia Wright", "Ruth Negga"],
      answer: "Lupita Nyong’o",
      explanation: "Gage Skidmore photographed her at San Diego Comic-Con in 2016.",
    },
  ],
} satisfies Record<string, Photo[]>;

const films: Photo[] = [
  categoryQuestions["movie-quiz"],
  {
    prompt: "Which early film puts you on this platform?",
    image: { src: "/quiz-previews/movie-2.jpg", alt: "A steam locomotive approaches a line of people waiting on the right.", width: 500, height: 329 },
    choices: ["The General", "The Great Train Robbery", "Arrival of a Train at La Ciotat", "Sherlock Jr."],
    answer: "Arrival of a Train at La Ciotat",
    explanation: "Look at the diagonal. The train seems to grow as it comes towards the camera.",
    credit: { name: "Auguste and Louis Lumière", source: "https://commons.wikimedia.org/wiki/File:L%27Arriv%C3%A9e_d%27un_train_en_gare_de_La_Ciotat.jpg", license: "Public domain", changes: "Wikimedia Commons thumbnail." },
  },
  {
    prompt: "Where is this crowd coming from?",
    image: { src: "/quiz-previews/movie-3.jpg", alt: "A crowd pours out through a wide courtyard gate onto a sunlit street.", width: 500, height: 335 },
    choices: ["Workers Leaving the Lumière Factory", "The Kid", "City Lights", "The Crowd"],
    answer: "Workers Leaving the Lumière Factory",
    explanation: "This time a gate down the middle sends people out to both edges of the frame.",
    credit: { name: "Lumière factory film, Lyon", source: "https://commons.wikimedia.org/wiki/File:Sortieusinelumiere.jpg", license: "Public domain", changes: "Wikimedia Commons thumbnail." },
  },
];

const television: WarmupQuestion[] = [
  categoryQuestions["tv-series-quiz"],
  {
    prompt: "Which PBS series took this trip?",
    clue: "Five parts, one universe. The first two stops are “Age of Stars” and “Milky Way”.",
    choices: ["Nature", "NOVA", "Frontline", "American Experience"],
    answer: "NOVA",
    explanation: "The five-part series is called NOVA Universe Revealed.",
    source: "https://www.pbs.org/wgbh/nova/series/nova-universe-revealed/",
  },
  {
    prompt: "Which series ranges this far?",
    clue: "David Attenborough narrates a journey from coasts to deserts and on to a world of extremes.",
    choices: ["Frozen Planet II", "Blue Planet II", "The Green Planet", "Planet Earth III"],
    answer: "Planet Earth III",
    explanation: "Planet Earth III follows changing habitats across the planet.",
    source: "https://www.bbcearth.com/shows/planet-earth-iii",
  },
];

export const warmups: Partial<Record<string, WarmupQuestion[]>> = {
  "movie-quiz": films, "actor-quiz": faces.actors, "actress-quiz": faces.actresses, "tv-series-quiz": television,
};
