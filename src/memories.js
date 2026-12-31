export const media = (name, external = false) =>
  external ? name : import.meta.env.BASE_URL + "media/" + name;
export const memories = [
  {
    "id": "sick-pics",
    "projectionImage": "x-ray.jpg",
    "type": "Photographs",
    "title": "The first day I called recovery",
    "description": "I was diagnosed with mixed anxiety and depressive disorder this year. I was so scared of choking that I could barely eat. My mum moved in with me, and the engineering lead at She Code Africa paid for my therapy. I kept these photos because getting through a day without an attack meant something to me.",
    "link": "",
    "slides": [
      {
        "file": "x-ray.jpg",
        "caption": "My X-ray from a hospital visit."
      },
      {
        "file": "sick-1.jpg",
        "caption": "Back home from the hospital."
      },
      {
        "file": "sick-2.jpg",
        "caption": "Another photo I kept from when I came home."
      },
      {
        "file": "sick-3.jpg",
        "caption": "Catching my breath after an anxiety attack."
      },
      {
        "file": "recovery.jpg",
        "caption": "My first day in months without an attack. I called this day one."
      }
    ]
  },
  {
    "id": "summit-cert",
    "projectionImage": "volunteer-summit-cert.jpg",
    "type": "Photographs",
    "title": "The people I finally got to meet",
    "description": "This was my first She Code Africa Volunteer Summit. SCA covered my flight, my stay and my meals. I got to meet other volunteers in person. I talked, laughed and made plenty of noise. I’d really missed that side of myself.",
    "link": "",
    "slides": [
      {
        "file": "volunteer-summit-cert.jpg",
        "caption": "Me with my volunteer certificate."
      },
      {
        "file": "summit-pic-1.jpg",
        "caption": "Our volunteer group photo."
      },
      {
        "file": "sca-summit-2.jpg",
        "caption": "With a fellow volunteer I met at the summit."
      },
      {
        "file": "summit-pic-3.jpg",
        "caption": "Look at me, shining teeth. Lol."
      }
    ]
  },
  {
    "id": "volunteer-summit-film",
    "projectionImage": "summit-pic-3.jpg",
    "type": "Film",
    "title": "My first buffet, on video",
    "description": "It was my first time at the Sheraton and my first buffet. I was learning to feel comfortable around food again, so even a breakfast video belongs in my yearbook. I also kept the clips of us just hanging out.",
    "link": "",
    "slides": [
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728819/my-2026-review/VID_20260918_061706_tduazo.mp4",
        "poster": "summit-pic-3.jpg",
        "caption": "Breakfast at the buffet."
      },
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728899/my-2026-review/Snapchat-836077629_yundnb.mp4",
        "poster": "summit-pic-3.jpg",
        "caption": "Hanging out with the other volunteers."
      },
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798729108/my-2026-review/3576be7a494e4fb1b5d886f3ef44aa73_dwqdi4.mp4",
        "poster": "summit-pic-3.jpg",
        "caption": "Lunch at the Sheraton buffet."
      },
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798729018/my-2026-review/Snapchat-22660766_zpy9qi.mp4",
        "poster": "summit-pic-3.jpg",
        "caption": "Me and my friend enjoying ourselves."
      },
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798727877/my-2026-review/vol-summit-film-1_ybyp3x.mp4",
        "poster": "summit-pic-3.jpg",
        "caption": "A clip from our volunteer summit."
      }
    ]
  },
  {
    "id": "summit-film",
    "projectionImage": "summit-studio-2.jpg",
    "type": "Film",
    "title": "Come to the summit with me",
    "description": "I’d worked on the summit website. Now I was getting ready to attend the event myself. These are the bits I filmed before and during my first She Code Africa Summit.",
    "link": "",
    "slides": [
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728547/my-2026-review/VID_20260919_084134_1_cx3xgy.mp4",
        "poster": "summit-studio-1.jpg",
        "caption": "Getting ready for the summit."
      },
      {
        "file": "https://res.cloudinary.com/dshuuqquj/video/upload/v1798728677/my-2026-review/VID-20260919-WA0017_nnponr.mp4",
        "poster": "summit-studio-1.jpg",
        "caption": "At the She Code Africa Summit."
      }
    ]
  },
  {
    "id": "summit-photos",
    "projectionImage": "summit-studio-1.jpg",
    "type": "Photographs",
    "title": "My summit shoot",
    "description": "I’d wanted a change of environment for months. SCA made it possible for me to take this trip. When I think about how much fun I had there, these are two pictures I want to keep.",
    "link": "",
    "slides": [
      {
        "file": "summit-studio-1.jpg",
        "caption": "A portrait from my summit shoot."
      },
      {
        "file": "summit-studio-2.jpg",
        "caption": "Another shot from that same session."
      }
    ]
  },
  {
    "id": "mest-ai",
    "projectionImage": "mest-1.jpg",
    "type": "Photographs",
    "title": "Getting to the MEST interview",
    "description": "I made it to the interview stage of the MEST AI Startup Program. I got to meet founders and talk to people about what they were building. I didn’t get into the program, but meeting them is still one of the things I want to remember.",
    "link": "",
    "slides": [
      {
        "file": "mest-1.jpg",
        "caption": "Getting ready for my MEST interview."
      },
      {
        "file": "mest-2.png",
        "caption": "The email about the MEST interview."
      }
    ]
  },
  {
    "id": "portfolio",
    "projectionImage": "portfoilo-1.png",
    "type": "Project",
    "title": "I built my portfolio twice",
    "description": "I was trying to put my work into words, and I ended up building two portfolio sites this year. One opens with an illustrated portrait and links to my résumé. The other brings my projects and writing together. You can visit each version from its picture.",
    "link": "",
    "slides": [
      {
        "file": "portfoilo-1.png",
        "caption": "The version with my illustrated portrait and résumé.",
        "link": "https://portfolio-chidalu.vercel.app/"
      },
      {
        "file": "portfolio-2.png",
        "caption": "The version that opens with links to my work and writing.",
        "link": "https://my-new-bolt-ai-portfolio.vercel.app/"
      }
    ]
  },
  {
    "id": "summit-website",
    "type": "Project",
    "title": "The summit website",
    "description": "I worked on the website for the 2026 She Code Africa Summit. It holds the speakers, sessions and recap from the Lagos event. It feels good to have both the site I helped build and the photos I took there in the same archive.",
    "link": "https://summit.shecodeafrica.org/",
    "projectionImage": "site-summit.webp",
    "slides": [
      {
        "file": "site-summit.webp",
        "caption": "The homepage for the summit I helped build a website for."
      }
    ],
    "resources": []
  },
  {
    "id": "stem-a-girl",
    "type": "Project",
    "title": "Helping girls get to their first lesson",
    "description": "I worked on the frontend of She Code Africa’s STEM-A-Girl learning site. My work included enrolment, account access and the course roadmap. I like being able to point to a simple thing a learner can do because those pieces work together: sign in, pick a course and open a lesson.",
    "link": "https://sag.shecodeafrica.org/",
    "projectionImage": "site-sag.webp",
    "slides": [
      {
        "file": "site-sag.webp",
        "caption": "The STEM-A-Girl homepage, where girls can start exploring courses."
      }
    ],
    "resources": []
  },
  {
    "id": "dalu",
    "type": "Project",
    "title": "I named my first coding agent Dalu",
    "description": "During MLH Global Hack Week I watched someone build a coding agent in Ruby. I wanted to try it in Python. I used Ollama to run Gemma on my laptop and wrote the part that lets it read, edit or run a file. It asks me before it changes or runs code. And yes, I named it after myself.",
    "link": "https://github.com/daluclemas/simple-cli-coding-agent",
    "projectionImage": "dalu-terminal.webp",
    "slides": [
      {
        "file": "dalu-terminal.webp",
        "caption": "Dalu in my terminal, from my Global Hack Week write-up."
      }
    ],
    "resources": [
      {
        "label": "Read how I built Dalu",
        "url": "https://dev.to/tochi_/a-global-hack-week-affair-open-source-building-my-first-local-ai-coding-agent-in-python-58a5"
      }
    ]
  },
  {
    "id": "sentry",
    "type": "Project",
    "title": "Why did Dalu try to run my file?",
    "description": "I asked Dalu to read a calculator file and explain it. Sentry showed me the extra step: Dalu also asked to run it. I limited the tools it could use for a read-only request and timed the wait for my permission separately. Then I asked the same question again.",
    "link": "https://github.com/daluclemas/simple-cli-coding-agent",
    "projectionImage": "trace-before.webp",
    "slides": [
      {
        "file": "trace-before.webp",
        "caption": "Before my fix: the trace shows a request to run Python after reading the file."
      },
      {
        "file": "trace-after.webp",
        "caption": "After my fix: two model calls and one file read. Dalu explained the calculator and stopped."
      }
    ],
    "resources": [
      {
        "label": "Watch my before recording",
        "url": "https://www.loom.com/share/fd07ae828e6842cea78f33cc93862931"
      },
      {
        "label": "Read my Sentry write-up",
        "url": "https://dev.to/tochi_/sentry-challenge-finding-and-fixing-unexpected-tool-calls-in-my-local-ai-coding-agent-1df3"
      }
    ]
  }
];
