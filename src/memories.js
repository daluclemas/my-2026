export const media = (name, external = false) =>
  external ? name : import.meta.env.BASE_URL + "media/" + name;
export const memories = [
  {
    id: "sick-pics",
    projectionImage: "x-ray.jpg",
    type: "Photographs",
    title: "MADD",
    description:
      "I attended my first ever She Code Africa Summit. It was an all expense paid trip by She Code Africa. They said 'Queens! Come let us spoil you' and they did. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "x-ray.jpg",
        caption: "X-Ray done at the hospital",
      },
      {
        file: "sick-1.jpg",
        caption: "I just came back from the hospital",
      },
      {
        file: "sick-2.jpg",
        caption: "I just came back from the hospital",
      },
      {
        file: "sick-3.jpg",
        caption: "I just got myself a bit after having an anxiety attack",
      },
      {
        file: "recovery.jpg",
        caption:
          "The first time in months that I didn't have an attack. Day 1 of recovery for me.",
      },
    ],
  },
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
        file: "volunteer-summit-cert.jpg",
        caption: "A picture of me and my certificate",
      },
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
    id: "volunteer-summit-film",
    projectionImage: "summit-pic-3.jpg",
    type: "Film",
    title: "She Code Africa Volunteer Summit",
    description:
      "I attended my first ever She Code Africa Volunteer Summit. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728819/my-2026-review/VID_20260918_061706_tduazo.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Breakfast Buffet",
      },
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728899/my-2026-review/Snapchat-836077629_yundnb.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Vibing with volunteers",
      },
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798729108/my-2026-review/3576be7a494e4fb1b5d886f3ef44aa73_dwqdi4.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Lunch Buffet at Sheraton Hotel",
      },
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798729018/my-2026-review/Snapchat-22660766_zpy9qi.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Vibing with my friend",
      },
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798727877/my-2026-review/vol-summit-film-1_ybyp3x.mp4",
        poster: "summit-pic-3.jpg",
        caption: "Volunteer Summit",
      },
    ],
  },
  {
    id: "summit-film",
    projectionImage: "summit-studio-2.jpg",
    type: "Film",
    title: "She Code Africa Summit Videos",
    description:
      "I attended my first ever She Code Africa Summit. It was an all expense paid trip by She Code Africa. They said 'Queens! Come let us spoil you' and they did. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728547/my-2026-review/VID_20260919_084134_1_cx3xgy.mp4",
        poster: "summit-studio-1.jpg",
        caption: "SCA Summit Prep",
      },
      {
        file: "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728677/my-2026-review/VID-20260919-WA0017_nnponr.mp4",
        poster: "summit-studio-1.jpg",
        caption: "SCA Summit",
      },
    ],
  },
  {
    id: "summit-photos",
    projectionImage: "summit-studio-1.jpg",
    type: "Photographs",
    title: "She Code Africa Summit Photos",
    description:
      "I attended my first ever She Code Africa Summit. It was an all expense paid trip by She Code Africa. They said 'Queens! Come let us spoil you' and they did. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "summit-studio-1.jpg",

        caption: "SCA Summit",
      },
      {
        file: "summit-studio-2.jpg",
        caption: "SCA Summit",
      },
    ],
  },
  {
    id: "mest-ai",
    projectionImage: "mest-1.jpg",
    type: "Photographs",
    title: "MEST AI Startup Program",
    description:
      "I attended my first ever She Code Africa Summit. It was an all expense paid trip by She Code Africa. They said 'Queens! Come let us spoil you' and they did. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "mest-1.jpg",
        caption: "MEST AI Prep",
      },
      {
        file: "mest-2.png",
        caption: "MEST AI Email",
      },
    ],
  },
  {
    id: "portfolio",
    projectionImage: "portfoilo-1.png",
    type: "Photographs",
    title: "Portfolio",
    description:
      "I attended my first ever She Code Africa Summit. It was an all expense paid trip by She Code Africa. They said 'Queens! Come let us spoil you' and they did. It was the break and change of environment I needed after my break down. I had so much fun. Went to Sheraton hotel for the first time and experienced eating my first ever buffet. I met other amazing volunteers and made the best noise ever. It was an opportunity to unwind and I am forever grateful for that experience.",
    link: "",
    slides: [
      {
        file: "portfoilo-1.png",
        caption: "MEST AI Prep",
        link:""
      },
      {
        file: "portfolio-2.png",
        caption: "MEST AI Email",
        link:""
      },
    ],
  },
];
