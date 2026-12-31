export const media = (name) => import.meta.env.BASE_URL + "media/" + name;
export const memories = [
  {
    id: "field-notes",
    projectionImage: "mountain.webp",
    type: "Project",
    title: "Field Notes",
    description:
      "A little notebook for the things you notice on a walk. This sample project gathers photographs and observations into a pocket-sized field guide.",
    link: "./notebook.html",
    slides: [
      {
        file: "notes-lake.webp",
        caption: "The lakeside entry in the notebook.",
      },
      {
        file: "notes-forest.webp",
        caption: "A second entry, under the trees.",
      },
    ],
  },
  {
    id: "quiet-places",
    type: "Photographs",
    title: "Quiet places",
    description:
      "A collection of places where the light does most of the talking. An evening by the water, a line of mountains, a city seen from above.",
    slides: [
      { file: "coast.webp", caption: "The last light across the shore." },
      { file: "mountain.webp", caption: "A cabin reflected in the lake." },
      { file: "street.webp", caption: "Rooftops stretching to the horizon." },
    ],
  },
  {
    id: "in-motion",
    type: "Film",
    title: "A little motion",
    description:
      "Two short, silent studies of light and stillness. The first follows the shoreline. The second takes us into the trees.",
    slides: [
      {
        file: "coast.mp4",
        poster: "coast.webp",
        caption: "Study I · Along the shore.",
      },
      {
        file: "woods.mp4",
        poster: "woods.webp",
        caption: "Study II · Into the woods.",
      },
    ],
  },
];
