export const media = (name) => import.meta.env.BASE_URL + "media/" + name;
export const memories = [
  {
    id: "summit-cert",
    projectionImage: "volunteer-summit-cert.jpg",
    type: "Photographs",
    title: "SCA Volunteer Summit",
    description:
      "I attended my first ever She Code Africa Volunteer Summit. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "summit-pic-1.jpg",
        caption: "Group picture of volunteers",
      },
      {
        file: "sca-summit-2.jpg",
        caption: "A picture of me and a volunteer I met.",
      },
      {
        file: "summit-pic-3.jpg",
        caption: "A rare picture of me shinning teeth",
      },
    ],
  },
  {
    id: "summit-film",
    projectionImage: "volunteer-summit-cert.jpg",
    type: "Film",
    title: "SCA Volunteer Summit",
    description:
      "I attended my first ever She Code Africa Volunteer Summit. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "coast.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Study I · Along the shore.",
      },
      {
        file: "summit-pic-1.jpg",
        caption: "Group picture of volunteers",
        poster: "summit-pic-3.jpg",
      },
      {
        file: "sca-summit-2.jpg",
        caption: "A picture of me and a volunteer I met.",
        poster: "summit-pic-3.jpg",
      },
      {
        file: "summit-pic-3.jpg",
        caption: "A rare picture of me shinning teeth",
        poster: "summit-pic-3.jpg",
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
