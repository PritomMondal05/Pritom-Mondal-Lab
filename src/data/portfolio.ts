// Auto-extracted from PritomMondal05/Pritom-Mondal-Lab — all 20 real portfolio projects

export type ProjectCategory = "all" | "uiux" | "social" | "event";

export interface ProjectImage {
  url: string;
  name: string;
}

export interface ProjectSection {
  title: string;
  description: string;
  layout: "grid-1-wide" | "grid-2-col" | "grid-3-col" | "grid-4-col";
  images: ProjectImage[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  isWide: boolean;
  cover: string;
  intro: string;
  tools: string[];
  imageCount: number;
  sections: ProjectSection[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    "id": "project-uiux-fundbridge",
    "title": "FundBridge - Web Portal",
    "shortTitle": "FUNDBRIDGE - WEB PORTAL",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/FundBridge/Landing%20Page.webp",
    "intro": "FundBridge is a comprehensive fintech and investment management platform engineered to streamline asset allocation, portfolio tracking, and secure transaction workflows.\nBuilt with an intuitive administrative portal, high-density data tables, and custom financial analytics dashboards to provide real-time capital insight.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 6,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Complete responsive landing page layout, hero architecture, and fintech conversion flow.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/Landing%20Page.webp",
            "name": "FundBridge - Full Landing Page"
          }
        ]
      },
      {
        "title": "Administrative Portal & Analytics Dashboards",
        "description": "Administrative authentication workflows, system dashboard, and high-density financial analytics views.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/%5B1%5D%20Admin%20Login.webp",
            "name": "Admin Login"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/%5B2%5D%20Admin%20Dashboard.webp",
            "name": "Admin Dashboard"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/%5B3%5D%20Admin%20Portal.webp",
            "name": "Admin Portal"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/Portal%202.webp",
            "name": "Portal Analytics"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/FundBridge/Portal%203.webp",
            "name": "Financial Overview"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-banik",
    "title": "Banik - Landing Page",
    "shortTitle": "BANIK - LANDING PAGE",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/Banik%20Landing%20Page/Banik%20Landing%20Page.webp",
    "intro": "Banik is a modern, high-conversion e-commerce landing page crafted for modern retail businesses and growing digital brands.\nFeaturing clean editorial typography, structured hero banners, responsive product highlights, and a frictionless purchase call-to-action layout.",
    "tools": [
      "Figma",
      "Adobe Illustrator"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Complete full-scroll e-commerce website design with product collections, seasonal campaigns, and checkout conversion blocks.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/Banik%20Landing%20Page/Banik%20Landing%20Page.webp",
            "name": "Banik - Full Landing Page"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-graphland",
    "title": "Graphland - Landing Page",
    "shortTitle": "GRAPHLAND - AGENCY LANDING",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/Graphland/LANDING.webp",
    "intro": "Graphland is a high-impact digital agency and creative tech studio landing page designed to showcase design services and interactive digital work.\nBuilt with dynamic visual grid structures, bold typographic contrast, and engaging portfolio section layouts to maximize client conversions.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Full agency website design from hero to footer featuring interactive portfolio reels, service offerings, and booking flows.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/Graphland/LANDING.webp",
            "name": "Graphland - Full Landing Page"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-pocketninja",
    "title": "Pocket Ninja - Web Development Agency",
    "shortTitle": "POCKET NINJA - WEB AGENCY",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/Pocket%20Ninja%20Landing/Pocket%20Ninja%20Landing%20Page.webp",
    "intro": "Pocket Ninja is a creative web development agency landing page designed to showcase custom software engineering, web design services, and digital product portfolios.\nFeaturing interactive hero graphics, service breakdowns, tech stack highlights, and client consultation workflows.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "End-to-end agency website architecture highlighting full-stack engineering services, interactive case studies, and quote estimation.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/Pocket%20Ninja%20Landing/Pocket%20Ninja%20Landing%20Page.webp",
            "name": "Pocket Ninja - Full Landing Page"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-eventverse",
    "title": "BRACU EventVerse - Landing Page",
    "shortTitle": "BRACU EVENTVERSE",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/BRACU%20EventVerse%20Landing/BRACU%20EventVerse%20Landing%20Page.webp",
    "intro": "BRACU EventVerse is a university event management and student registration portal landing page created for campus activity discovery.\nFeaturing real-time event schedules, speaker profiles, multi-track registration flows, and an intuitive user navigation system for university students.",
    "tools": [
      "Figma",
      "Adobe Illustrator"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Comprehensive university event discovery website showcasing event calendars, speaker lineups, ticket registration, and venue maps.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/BRACU%20EventVerse%20Landing/BRACU%20EventVerse%20Landing%20Page.webp",
            "name": "BRACU EventVerse - Full Landing Page"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-connectcare",
    "title": "ConnectCare - Landing Page",
    "shortTitle": "CONNECTCARE - HEALTHCARE UI",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/ConnectCare%20Landing%20Page/connect%20care%20ui.webp",
    "intro": "ConnectCare is a patient-first digital healthcare platform landing page designed to simplify online doctor consultations and medical appointment bookings.\nBuilt with accessible UI components, telehealth service breakdowns, and clear emergency contact navigation.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Complete healthcare platform website highlighting doctor specializations, instant video appointment booking, and patient testimonials.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/ConnectCare%20Landing%20Page/connect%20care%20ui.webp",
            "name": "ConnectCare - Full Landing Page"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-personalweb",
    "title": "My Personal Website",
    "shortTitle": "MY PERSONAL WEBSITE",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/My%20Personal%20Website/SIMPLE%20BUT%20GORGEOUS%20PORTFOLIO%20WEBSITE.webp",
    "intro": "Personal portfolio website design built to showcase UI/UX design projects, HCI research, and creative web development work.\nCrafted with a minimal token-driven design system, clean ash color palette, and frictionless navigation across case studies and contact channels.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 1,
    "sections": [
      {
        "title": "Full Website Landing Page View",
        "description": "Full-scroll minimal portfolio website design incorporating responsive grid systems, clean typography hierarchy, and case studies.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/My%20Personal%20Website/SIMPLE%20BUT%20GORGEOUS%20PORTFOLIO%20WEBSITE.webp",
            "name": "Personal Portfolio - Full Website View"
          }
        ]
      }
    ]
  },
  {
    "id": "project-uiux-alumnet",
    "title": "Alumnet - Community Ecosystem",
    "shortTitle": "ALUMNET - COMMUNITY",
    "category": "uiux",
    "categoryLabel": "UI/UX",
    "year": "2026",
    "isWide": true,
    "cover": "/sites/pritom/works/UI%20Design/Alumnet/START.webp",
    "intro": "Alumnet is a digital alumni community ecosystem engineered to connect university graduates, facilitate professional networking, and streamline alumni engagement.\nFeaturing verified job portal interfaces, interactive event hubs, real-time community chat, and graduate directory management.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 4,
    "sections": [
      {
        "title": "Full Web Portal Landing Page View",
        "description": "Main community portal entry experience, onboarding hero, and university ecosystem overview.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/Alumnet/START.webp",
            "name": "Alumnet - Main Web Portal"
          }
        ]
      },
      {
        "title": "Community Modules & Interactive Features",
        "description": "Dedicated digital modules for career job boards, networking events, and direct messaging.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/UI%20Design/Alumnet/job.webp",
            "name": "Job & Career Board"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/Alumnet/events.webp",
            "name": "Alumni Events Hub"
          },
          {
            "url": "/sites/pritom/works/UI%20Design/Alumnet/chat.webp",
            "name": "Direct Community Messaging"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-bucc",
    "title": "BRAC University Computer Club Social Campaign",
    "shortTitle": "BUCC SOCIAL CAMPAIGN",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2024 - 2026",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BRAC-University-Computer-Club%20Cover.webp",
    "intro": "A comprehensive collection of social media identities, recruitment drives, workshop announcements, and national day tribute graphics designed for BRAC University Computer Club (BUCC).\nCrafted over multiple university terms to engage tech students and club members.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 46,
    "sections": [
      {
        "title": "Official Club Cover & Core Brand Banner",
        "description": "Full-width official club cover banner.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BRAC-University-Computer-Club%20Cover.webp",
            "name": "BRAC-University-Computer-Club Cover"
          }
        ]
      },
      {
        "title": "BUCC Recruitment Campaign",
        "description": "Term recruitment posters, team callouts, and membership drive graphics.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/493452008_1517298929468950_6082112834958631497_n.webp",
            "name": "493452008_1517298929468950_6082112834958631497_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/493599882_1517304169468426_8104896361485463430_n%201.webp",
            "name": "493599882_1517304169468426_8104896361485463430_n 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/494466460_1517299109468932_6246287176784647279_n.webp",
            "name": "494466460_1517299109468932_6246287176784647279_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/Creative-1%201.webp",
            "name": "Creative-1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/LESSGOOOO%201.webp",
            "name": "LESSGOOOO 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/meme%202%201.webp",
            "name": "meme 2 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/New%20recruitment%20Fall%2024%20BUFC%201.webp",
            "name": "New recruitment Fall 24 BUFC 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BUCC%20Recruitment%20Poster/R%26D-1%201.webp",
            "name": "R&D-1 1"
          }
        ]
      },
      {
        "title": "Club Fair Banners & Campaigns",
        "description": "Club fair booth graphics, dimenzion event banners, and club fair posts.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/515017617_1572739227258253_2286483054892008813_n.webp",
            "name": "515017617_1572739227258253_2286483054892008813_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/515266784_1577757493423093_5425704274681388423_n.webp",
            "name": "515266784_1577757493423093_5425704274681388423_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/dimenzion%20event%20banner.webp",
            "name": "dimenzion event banner"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/Iamges%20(1).webp",
            "name": "Iamges (1)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/Iamges%20(2).webp",
            "name": "Iamges (2)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Club%20Fair/Iamges%20(3).webp",
            "name": "Iamges (3)"
          }
        ]
      },
      {
        "title": "Convolution Tech Fest & Recruitment Series",
        "description": "Convolution summer fest timelines, test progress, and hour counter posts.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/BUCC%20CON%20S-25%20Interview%20progress%201.webp",
            "name": "BUCC CON S-25 Interview progress 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/BUCC%20CON%20S-25%20test%20progress%201.webp",
            "name": "BUCC CON S-25 test progress 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/BUCC%20CONVOLUTION%20SUMMER%202025%20DC%201.webp",
            "name": "BUCC CONVOLUTION SUMMER 2025 DC 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/BUCC%20CONVOLUTION%20SUMMER%202025%20HOURS%20LEFT%201.webp",
            "name": "BUCC CONVOLUTION SUMMER 2025 HOURS LEFT 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/BUCC%20CONVOLUTION%20SUMMER%202025%20Process%201.webp",
            "name": "BUCC CONVOLUTION SUMMER 2025 Process 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/Iamges%20(1).webp",
            "name": "Iamges (1)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/Iamges%20(2).webp",
            "name": "Iamges (2)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/Iamges%20(3).webp",
            "name": "Iamges (3)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/INSTRUCTIONS%201.webp",
            "name": "INSTRUCTIONS 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Convolution%20BUCC%20Requritment/%5BTEMPLATE%5D%20BUCC%20CONVOLUTION%20SUMMER%202025%20CLOSED%201.webp",
            "name": "[TEMPLATE] BUCC CONVOLUTION SUMMER 2025 CLOSED 1"
          }
        ]
      },
      {
        "title": "Seminars, Workshops & Programs",
        "description": "Product management, sign language, SQA, HCCS seminars, and esports tournament posters.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/573573979_1682765212922320_4506889940275431555_n.webp",
            "name": "573573979_1682765212922320_4506889940275431555_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/Bit%20by%20Qubit%202.webp",
            "name": "Bit by Qubit 2"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/BLACK%20Mockup.webp",
            "name": "BLACK Mockup"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/BUCC%20DLT%201.webp",
            "name": "BUCC DLT 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/Creative%20Session%202.webp",
            "name": "Creative Session 2"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/Esports%20tournament%20%201.webp",
            "name": "Esports tournament  1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/HCCS%20Poster-%20Dr%20Upol.webp",
            "name": "HCCS Poster- Dr Upol"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/Mockup%201%20copy.webp",
            "name": "Mockup 1 copy"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/RS%20Activity%201.webp",
            "name": "RS Activity 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/Session-on-Product-management%201.webp",
            "name": "Session-on-Product-management 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/THE-SIGN-LANGUAGE-3%201.webp",
            "name": "THE-SIGN-LANGUAGE-3 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/TIB%20Poster%201.webp",
            "name": "TIB Poster 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/Seminars%2CWorkshops%20and%20Programms/W%20on%20SQA%20Backdrop%201.webp",
            "name": "W on SQA Backdrop 1"
          }
        ]
      },
      {
        "title": "National Days & Cultural Tributes",
        "description": "Commemorative graphics for 21st Feb, Independence Day, Eid, and Founder tributes.",
        "layout": "grid-4-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/14%20December%20Post%201.webp",
            "name": "14 December Post 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/BUCC%2021%20Feb%201.webp",
            "name": "BUCC 21 Feb 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/BUCC%20Durga%20Puja%202023%20Final%201.webp",
            "name": "BUCC Durga Puja 2023 Final 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/BUCC%20Ramadan%20Kareem%201.webp",
            "name": "BUCC Ramadan Kareem 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/fazle%20hasan%20abed.webp",
            "name": "fazle hasan abed"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/Pohela%20boishakh%201437%201.webp",
            "name": "Pohela boishakh 1437 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/Programmers%20day.webp",
            "name": "Programmers day"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/National%20Days%20Social%20Media%20Design/Sir%20Fazle%20Hasan%20Abed%20Death%20Anniversary%20Post%201.webp",
            "name": "Sir Fazle Hasan Abed Death Anniversary Post 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-graphland",
    "title": "Graphland Social & Brand Identity",
    "shortTitle": "GRAPHLAND BRAND IDENTITY",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2026",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/Graphland/SM%20Post%201.webp",
    "intro": "Brand stationery mockups, employee ID cards, business card mockups, national holiday posts, and digital studio campaign post series created for Graphland studio.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 26,
    "sections": [
      {
        "title": "Devhub Platform Banners & Visuals",
        "description": "Devhub platform covers, logo identity, and social media banners.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Devhub/cover%201.webp",
            "name": "cover 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Devhub/devhub%20icon%20logo%201.webp",
            "name": "devhub icon logo 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Devhub/logo%201.webp",
            "name": "logo 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Devhub/socials%201%201.webp",
            "name": "socials 1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Devhub/socials%202%201.webp",
            "name": "socials 2 1"
          }
        ]
      },
      {
        "title": "Brand Identity, Stationery & Festival Posts",
        "description": "Logo identity, stationery mockups, ID cards, V-cards, and holiday greetings.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/1st%20boishakh%201.webp",
            "name": "1st boishakh 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/26%20march%202026%202%201.webp",
            "name": "26 march 2026 2 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Bday%20Post%201.webp",
            "name": "Bday Post 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Eid%20Post%202026%201.webp",
            "name": "Eid Post 2026 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Garphland%20logo%201.webp",
            "name": "Garphland logo 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/ID%20Card%20PSD%20Mockup%201.webp",
            "name": "ID Card PSD Mockup 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Post%20type%202%201.webp",
            "name": "Post type 2 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/SM%20Post%201.webp",
            "name": "SM Post 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Stationery_Mockup%201.webp",
            "name": "Stationery_Mockup 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/V%20card%20mockup%201.webp",
            "name": "V card mockup 1"
          }
        ]
      },
      {
        "title": "Project Mockups & 3D Showcases",
        "description": "iMac studio displays, iPhone 17 Pro mockups, tablet screens, and mobile app frames.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/3k%20_%20Free%20iMac%20Photoshop%201.webp",
            "name": "3k _ Free iMac Photoshop 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/app%201.webp",
            "name": "app 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/Free_Tablet_Mockup_1%201.webp",
            "name": "Free_Tablet_Mockup_1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/Gemini_Generated_Image_dvo37ddvo37ddvo3%201.webp",
            "name": "Gemini_Generated_Image_dvo37ddvo37ddvo3 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/Gemini_Generated_Image_q8gvbuq8gvbuq8gv%201.webp",
            "name": "Gemini_Generated_Image_q8gvbuq8gvbuq8gv 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/Hand-Holding-iPhone-17-Pro-Free-psd-Mockup%201.webp",
            "name": "Hand-Holding-iPhone-17-Pro-Free-psd-Mockup 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/iPhone-Air-Showcase-Screens-Free-psd-Mockup%201.webp",
            "name": "iPhone-Air-Showcase-Screens-Free-psd-Mockup 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/Layer%2021%201.webp",
            "name": "Layer 21 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/LL_iPhone11-Mockup_Angle2%201.webp",
            "name": "LL_iPhone11-Mockup_Angle2 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/web%202.webp",
            "name": "web 2"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Graphland/Projects/web-Recovered%201.webp",
            "name": "web-Recovered 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-intrahactive",
    "title": "Intrahactive 1.0 Hackathon",
    "shortTitle": "INTRAHACTIVE 1.0 HACKATHON",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2025",
    "isWide": true,
    "cover": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/1x1%20Social%20Media%201.webp",
    "intro": "Visual identity system, registration banners, MOU partner announcements, webinar series posters, and grand finale ceremony graphics for Intrahactive 1.0 hackathon.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 20,
    "sections": [
      {
        "title": "Official Hackathon Banner & Core Visuals",
        "description": "Full-width Facebook cover banner and primary registration visuals.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/1x1%20Social%20Media%201.webp",
            "name": "1x1 Social Media 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/24%20Hours%20Remainning%201.webp",
            "name": "24 Hours Remainning 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Facebook%20cover%20final%201.webp",
            "name": "Facebook cover final 1"
          }
        ]
      },
      {
        "title": "MOU Partners, Webinar Series & Social Posts",
        "description": "Partner MOUs, webinar series posters, deadline extensions, and grand finale graphics.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/492543243_1515639539634889_4460274707895109743_n.webp",
            "name": "492543243_1515639539634889_4460274707895109743_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/492663685_1515225163009660_7504695283570603340_n.webp",
            "name": "492663685_1515225163009660_7504695283570603340_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/493331077_1515619919636851_4581681847600197557_n.webp",
            "name": "493331077_1515619919636851_4581681847600197557_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/494002146_1515225433009633_9019673530404946010_n.webp",
            "name": "494002146_1515225433009633_9019673530404946010_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Content%201.webp",
            "name": "Content 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Deadline%20extended%201.webp",
            "name": "Deadline extended 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Debug%20-03%201.webp",
            "name": "Debug -03 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/For%20Social%20Media%20Post%201.webp",
            "name": "For Social Media Post 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Grand-Finale%201.webp",
            "name": "Grand-Finale 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Images%20%20(1).webp",
            "name": "Images  (1)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Images%20%20(2).webp",
            "name": "Images  (2)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/MOU%201%201.webp",
            "name": "MOU 1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/MOU%203%201.webp",
            "name": "MOU 3 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Online%20Comp%201.webp",
            "name": "Online Comp 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Vol--02%201.webp",
            "name": "Vol--02 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Webinar%201.1%201.webp",
            "name": "Webinar 1.1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Intrahactive%201.0/Webinar%201.5%201.webp",
            "name": "Webinar 1.5 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-bitbattles",
    "title": "Bit Battles Programming Contest",
    "shortTitle": "BIT BATTLES CONTEST",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2025",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/Bit%20Battles/Bit%20Battles%201X1%20FINAL%201.webp",
    "intro": "Visual branding system, Facebook event headers, contestant post series, and announcement graphics created for Bit Battles competitive programming contest.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 17,
    "sections": [
      {
        "title": "Official Contest Banner & Header Visuals",
        "description": "Full-width contest event cover and official messenger header graphics.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Banner.webp",
            "name": "Banner"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Bit%20Battles%20Event%20Cover%20FINAL%201.webp",
            "name": "Bit Battles Event Cover FINAL 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Bit%20Battles%20Messenger%20%201.webp",
            "name": "Bit Battles Messenger  1"
          }
        ]
      },
      {
        "title": "Contest Highlights & Event Photos",
        "description": "Live programming contest highlights and auditorium views.",
        "layout": "grid-2-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Event%20Images%20(1).webp",
            "name": "Event Images (1)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Event%20Images%20(2).webp",
            "name": "Event Images (2)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Event%20Images%20(3).webp",
            "name": "Event Images (3)"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Event%20Images%20(4).webp",
            "name": "Event Images (4)"
          }
        ]
      },
      {
        "title": "Contest Announcement & Social Media Series",
        "description": "Contest square visuals, post series, mentions, and contestant announcements.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/517134872_1577092760156233_7706091079652495571_n.webp",
            "name": "517134872_1577092760156233_7706091079652495571_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/518321093_1586145185917657_2863071454949104301_n.webp",
            "name": "518321093_1586145185917657_2863071454949104301_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/518342408_1586235305908645_6119783951284874947_n.webp",
            "name": "518342408_1586235305908645_6119783951284874947_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/518345533_1579347249930784_4902600130472194009_n.webp",
            "name": "518345533_1579347249930784_4902600130472194009_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/519683533_1587582035773972_5359610138766970599_n.webp",
            "name": "519683533_1587582035773972_5359610138766970599_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/519698102_1587582012440641_6834510107719014314_n.webp",
            "name": "519698102_1587582012440641_6834510107719014314_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/520241543_1587582025773973_7265997395948991178_n.webp",
            "name": "520241543_1587582025773973_7265997395948991178_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/520415812_1585778192621023_2463078684636553249_n.webp",
            "name": "520415812_1585778192621023_2463078684636553249_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Bit%20Battles%201X1%20FINAL%201.webp",
            "name": "Bit Battles 1X1 FINAL 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Bit%20Battles/Mention%201.webp",
            "name": "Mention 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-adalovelace",
    "title": "Ada Lovelace Mindstorm 1.0",
    "shortTitle": "ADA LOVELACE MINDSTORM 1.0",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2025",
    "isWide": true,
    "cover": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/ALM1.0%20Post%2001%201.webp",
    "intro": "Visual branding identity, stage banners, contestant invitation designs, promotional social post series, and winner recognition cards created for Ada Lovelace Mindstorm 1.0 women-in-tech competition.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 10,
    "sections": [
      {
        "title": "Official Event Stage Banner & Identity",
        "description": "Full-width 8x10 ft stage banner and primary visual identity.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/ALM1.0%20Post%2001%201.webp",
            "name": "ALM1.0 Post 01 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/Banner%208x10%20ft%201.webp",
            "name": "Banner 8x10 ft 1"
          }
        ]
      },
      {
        "title": "Contestant Invitations & Winner Recognition Cards",
        "description": "Invitations, post series, champion announcements, and winner certificates.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/494592629_1519796712552505_2192168026438674036_n.webp",
            "name": "494592629_1519796712552505_2192168026438674036_n"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/ALM1.0%20Post%2002%201.webp",
            "name": "ALM1.0 Post 02 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/ALM1.0%20Post%2004%202.webp",
            "name": "ALM1.0 Post 04 2"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/ALM1.0_invitation%201.webp",
            "name": "ALM1.0_invitation 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/Image.webp",
            "name": "Image"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/Winner%20Announcement%201%201.webp",
            "name": "Winner Announcement 1 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/Winner%20Announcement%202%201.webp",
            "name": "Winner Announcement 2 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Ada%20Lovelace%20Mindstrom%201.0/Winner%20Announcement%203%201.webp",
            "name": "Winner Announcement 3 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-devchangemakers",
    "title": "Dev Change Makers Campaign",
    "shortTitle": "DEV CHANGE MAKERS",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2026",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/Dev%20Change%20Makers/GitAICampusVerse%20AIUB%20Post.webp",
    "intro": "Brand identity, official crest logo, and social media speaker posters engineered for Dev Change Makers and GitAI CampusVerse events across AIUB & DIU universities.\nDesigned to showcase developer talent and AI workshops.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 4,
    "sections": [
      {
        "title": "Official Campaign Crest & Core Banners",
        "description": "Full-width official crest logo and AIUB campus banner.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Dev%20Change%20Makers/DevChange%20Makers%20Logo%20V26.webp",
            "name": "DevChange Makers Logo V26"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Dev%20Change%20Makers/GitAICampusVerse%20AIUB%20Post.webp",
            "name": "GitAICampusVerse AIUB Post"
          }
        ]
      },
      {
        "title": "CampusVerse Speaker Series",
        "description": "AIUB and DIU university speaker posters.",
        "layout": "grid-2-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Dev%20Change%20Makers/GitAICampusVerse%20AIUB%20Spkaer%20Poster_.webp",
            "name": "GitAICampusVerse AIUB Spkaer Poster_"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Dev%20Change%20Makers/GitAICampusVerse%20DIU%20Spkaer%20Poster_.webp",
            "name": "GitAICampusVerse DIU Spkaer Poster_"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-basisbracu",
    "title": "BASIS BRACU Branch Tech Series",
    "shortTitle": "BASIS BRACU BRANCH",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2025",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20BUCC%20CV%20Seminar%20Final%201.webp",
    "intro": "Social media graphics, stage backdrops, CV clinic seminar posters, and national day banners designed for BASIS Student Branch at BRAC University.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 6,
    "sections": [
      {
        "title": "Stage Backdrops & Banners",
        "description": "Full-size stage backdrops for CV Clinic seminar series.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20BUCC%20CV%20Seminar%20Final%20Backdrop%2002%201.webp",
            "name": "BASIS BUCC CV Seminar Final Backdrop 02 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20BUCC%20CV%20Seminar%20Final%20Backdrop%2003%201.webp",
            "name": "BASIS BUCC CV Seminar Final Backdrop 03 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20BUCC%20CV%20Seminar%20Final%20Backdrop%2004%201.webp",
            "name": "BASIS BUCC CV Seminar Final Backdrop 04 1"
          }
        ]
      },
      {
        "title": "CV Seminar Posters & National Day Banners",
        "description": "Seminar graphics, BASIS NASA collaboration, and Independence Day post.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/26%20March%20Post%201.webp",
            "name": "26 March Post 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20BUCC%20CV%20Seminar%20Final%201.webp",
            "name": "BASIS BUCC CV Seminar Final 1"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/BASIS%20BRACU%20Branch/BASIS%20NASA%201.webp",
            "name": "BASIS NASA 1"
          }
        ]
      }
    ]
  },
  {
    "id": "project-social-shahitto",
    "title": "Shahitto Sandarshana Cultural Campaign",
    "shortTitle": "SHAHITTO SANDARSHANA",
    "category": "social",
    "categoryLabel": "Social Media",
    "year": "2020 - 2022",
    "isWide": false,
    "cover": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/Pohela%20Boishakh%201428.webp",
    "intro": "An elegant editorial social media post series created for Shahitto Sandarshana cultural literature platform.\nCelebrating national Bangladesh heritage, Independence Day, International Mother Language Day, and literary milestones with high typographic fidelity.",
    "tools": [
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 10,
    "sections": [
      {
        "title": "Cultural Campaign Covers & Key Visuals",
        "description": "Full-width heritage celebration visuals.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/26%20march%20independence%20day.webp",
            "name": "26 march independence day"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/Pohela%20Boishakh%201428.webp",
            "name": "Pohela Boishakh 1428"
          }
        ]
      },
      {
        "title": "Heritage & Literature Post Series",
        "description": "Mother Language Day, Victory Day, Eid greetings, and World Book Day series.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/16%20December%202020_.webp",
            "name": "16 December 2020_"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/21%20February%202021_.webp",
            "name": "21 February 2021_"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/26%20march%202022%20post.webp",
            "name": "26 march 2022 post"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/EID%202020%202.webp",
            "name": "EID 2020 2"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/EID%202022%20post.webp",
            "name": "EID 2022 post"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/EID%20mubarak%202021.webp",
            "name": "EID mubarak 2021"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/International%20Womens%20Day.webp",
            "name": "International Womens Day"
          },
          {
            "url": "/sites/pritom/works/Social%20Media/Shahitto%20Sandarshana/World%20Book%20Day.webp",
            "name": "World Book Day"
          }
        ]
      }
    ]
  },
  {
    "id": "project-event-cndb2026",
    "title": "Cloud Native Days Bangladesh 2026",
    "shortTitle": "CLOUD NATIVE DAYS 2026",
    "category": "event",
    "categoryLabel": "Event Branding",
    "year": "2026",
    "isWide": false,
    "cover": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/CNDB26%20Call%20for%20speaker%201.webp",
    "intro": "Cloud Native Days Bangladesh 2026 is the premier cloud-native and DevOps event identity in Bangladesh.\nDesigned key visual identities, stage backdrops, speaker announcement systems, workshop schedules, and sponsor tier banners to build a cohesive national tech conference presence.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 21,
    "sections": [
      {
        "title": "Official Event Banners & Schedule",
        "description": "Primary conference banners, master schedule cards, and workshop timelines.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Banner%20and%20Schedule/event%20schedule%20%201.webp",
            "name": "event schedule  1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Banner%20and%20Schedule/PR%201.webp",
            "name": "PR 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Banner%20and%20Schedule/workshop%20schedule_%201.webp",
            "name": "workshop schedule_ 1"
          }
        ]
      },
      {
        "title": "Social Media & Sponsor Announcements",
        "description": "Call for speakers, sponsor tiers, partner graphics, and social releases.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/CNDB26%20Call%20for%20ISP_%201.webp",
            "name": "CNDB26 Call for ISP_ 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/CNDB26%20Call%20for%20speaker%201.webp",
            "name": "CNDB26 Call for speaker 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/CNDB26%20Call%20for%20sponsor_%201.webp",
            "name": "CNDB26 Call for sponsor_ 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/event%20reg%20closed%201.webp",
            "name": "event reg closed 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/panel%20discussion%20with%20topic%20final%20final%201.webp",
            "name": "panel discussion with topic final final 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/pr%20partner%201.webp",
            "name": "pr partner 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/Sponsor%201%201.webp",
            "name": "Sponsor 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/Sponsor%202%201.webp",
            "name": "Sponsor 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/Sponsor%204%201.webp",
            "name": "Sponsor 4 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/Sponsor%20f5%201.webp",
            "name": "Sponsor f5 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/Sponsor%20Quiz%20Winner%202%201.webp",
            "name": "Sponsor Quiz Winner 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/winner%201.webp",
            "name": "winner 1"
          }
        ]
      },
      {
        "title": "Event Photography & On-Site Highlights",
        "description": "Auditorium photography, stage atmosphere, and live event highlights.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(1).webp",
            "name": "Event Images (1)"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(2).webp",
            "name": "Event Images (2)"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(3).webp",
            "name": "Event Images (3)"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(5).webp",
            "name": "Event Images (5)"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(6).webp",
            "name": "Event Images (6)"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Images/Event%20Images%20(7).webp",
            "name": "Event Images (7)"
          }
        ]
      }
    ]
  },
  {
    "id": "project-event-kcd2024",
    "title": "Kubernetes Community Days Dhaka 2024",
    "shortTitle": "KUBERNETES COMMUNITY DAYS DHAKA",
    "category": "event",
    "categoryLabel": "Event Branding",
    "year": "2024",
    "isWide": true,
    "cover": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20BRANDING%20DRAFT%2001%201.webp",
    "intro": "Official event visual identity designed for CNCF Kubernetes Community Days (KCD) Dhaka 2024.\nFeaturing keynote speaker post templates, panel session graphics, sponsor appreciation cards, ticket sold out banners, and regional event collateral.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 36,
    "sections": [
      {
        "title": "Official Conference Banner",
        "description": "Primary event header banner & key visual identity.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/Banner/KCD%20Dhaka%20Banner.webp",
            "name": "KCD Dhaka Banner"
          }
        ]
      },
      {
        "title": "Keynote Speakers, Sponsors & Event Collateral",
        "description": "Speaker announcements, sponsor graphics, tickets, and panel discussion series.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/Event%20Images.webp",
            "name": "Event Images"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20All%20Panel%20speaker%201.webp",
            "name": "KCD All Panel speaker 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20ALL%20Ticket%20Sold%20Out%201.webp",
            "name": "KCD ALL Ticket Sold Out 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20BRANDING%20DRAFT%2001%201.webp",
            "name": "KCD BRANDING DRAFT 01 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Countdown%201%201.webp",
            "name": "KCD Countdown 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20EID%20POST%201.webp",
            "name": "KCD EID POST 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Gold%20Sponosor%20Post%201%201.webp",
            "name": "KCD Gold Sponosor Post 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Gold%20Sponosor%20Post%202%201.webp",
            "name": "KCD Gold Sponosor Post 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20KEY%20Speaker%201%201.webp",
            "name": "KCD KEY Speaker 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20KEY%20Speaker%202%201.webp",
            "name": "KCD KEY Speaker 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20KEY%20Speaker%203%201.webp",
            "name": "KCD KEY Speaker 3 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20May%20Day%201.webp",
            "name": "KCD May Day 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Noboborsho%201.webp",
            "name": "KCD Noboborsho 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Panel%20speaker%201%201.webp",
            "name": "KCD Panel speaker 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Panel%20speaker%202%201.webp",
            "name": "KCD Panel speaker 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Panel%20speaker%203%201.webp",
            "name": "KCD Panel speaker 3 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Panel%20speaker%205%201.webp",
            "name": "KCD Panel speaker 5 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Platinum%20Sponosor%202%201.webp",
            "name": "KCD Platinum Sponosor 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Platinum%20Sponosor%20F5%201.webp",
            "name": "KCD Platinum Sponosor F5 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Platinum%20Sponosor%20Post%202%201.webp",
            "name": "KCD Platinum Sponosor Post 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Platinum%20Sponosor%20Post%203%201.webp",
            "name": "KCD Platinum Sponosor Post 3 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Reg%20open%201.webp",
            "name": "KCD Reg open 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Social%20Media%20Post%201%201.webp",
            "name": "KCD Social Media Post 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Speaker%201%207.webp",
            "name": "KCD Speaker 1 7"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Speaker%2013%201.webp",
            "name": "KCD Speaker 13 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Speaker%202%201.webp",
            "name": "KCD Speaker 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Speaker%203%201.webp",
            "name": "KCD Speaker 3 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Speaker%204%201.webp",
            "name": "KCD Speaker 4 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Ticket%20Sold%20Out%201.webp",
            "name": "KCD Ticket Sold Out 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Venue%20Locations%201.webp",
            "name": "KCD Venue Locations 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Video%20YT%201.webp",
            "name": "KCD Video YT 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Workshop%201%201.webp",
            "name": "KCD Workshop 1 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Workshop%202%201.webp",
            "name": "KCD Workshop 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/KCD%20Workshop%203%201.webp",
            "name": "KCD Workshop 3 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Dhaka%202024%20Branding/Logo.webp",
            "name": "Logo"
          }
        ]
      }
    ]
  },
  {
    "id": "project-event-kcdchattogram2024",
    "title": "Kubernetes Community Days Chattogram 2024",
    "shortTitle": "KUBERNETES COMMUNITY DAYS CHATTOGRAM",
    "category": "event",
    "categoryLabel": "Event Branding",
    "year": "2024",
    "isWide": false,
    "cover": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20ALL%20Speaker%201.webp",
    "intro": "Dedicated event branding identity created for CNCF Kubernetes Community Days (KCD) Chattogram 2024 regional edition.\nFeaturing custom keynote speaker templates, panel discussion posters, regional sponsor highlights, and event schedule banners tailored for Chattogram cloud enthusiasts.",
    "tools": [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop"
    ],
    "imageCount": 19,
    "sections": [
      {
        "title": "Official Regional Conference Banner",
        "description": "Main KCD Chattogram regional event banner.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20banner.webp",
            "name": "KCD CTG banner"
          }
        ]
      },
      {
        "title": "Keynote Speakers, Panel Discussions & Regional Collateral",
        "description": "Speaker posters, panel discussion graphics, regional sponsor highlights, and countdown posts.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20ALL%20Speaker%201.webp",
            "name": "KCD CTG 2024 ALL Speaker 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Panel%20Speaker%201.webp",
            "name": "KCD CTG 2024 Panel Speaker 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2001%201.webp",
            "name": "KCD CTG 2024 Speaker Post 01 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2002%201.webp",
            "name": "KCD CTG 2024 Speaker Post 02 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2003%201.webp",
            "name": "KCD CTG 2024 Speaker Post 03 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2004%201.webp",
            "name": "KCD CTG 2024 Speaker Post 04 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2005%201.webp",
            "name": "KCD CTG 2024 Speaker Post 05 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2006%201.webp",
            "name": "KCD CTG 2024 Speaker Post 06 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%2007%201.webp",
            "name": "KCD CTG 2024 Speaker Post 07 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%202024%20Speaker%20Post%208.webp",
            "name": "KCD CTG 2024 Speaker Post 8"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20CFP%201.webp",
            "name": "KCD CTG CFP 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20CFS%201.webp",
            "name": "KCD CTG CFS 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20Countdown%201.webp",
            "name": "KCD CTG Countdown 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20Date%201.webp",
            "name": "KCD CTG Date 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20Event%20Day%201.webp",
            "name": "KCD CTG Event Day 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20Reg%20is%20open%20now%201.webp",
            "name": "KCD CTG Reg is open now 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/KCD%20CTG%20WM%202%201.webp",
            "name": "KCD CTG WM 2 1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/Kubernetes%20Community%20Days%20Chattogram%202024%20Branding/Logo.webp",
            "name": "Logo"
          }
        ]
      }
    ]
  },
  {
    "id": "project-event-nasa2024",
    "title": "NASA Space Apps Challenge Bangladesh 2024",
    "shortTitle": "NASA SPACE APPS 2024",
    "category": "event",
    "categoryLabel": "Event Branding",
    "year": "2024",
    "isWide": true,
    "cover": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-1.webp",
    "intro": "Official event branding, wide-format auditorium backdrop graphics, and social media campaign designs created for NASA Space Apps Challenge Bangladesh 2024.\nDesigned to inspire over 3,000 hackathon participants, judges, and space enthusiasm communities nationwide.",
    "tools": [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator"
    ],
    "imageCount": 5,
    "sections": [
      {
        "title": "Main Auditorium Stage Backdrops",
        "description": "Full-size wide auditorium stage backdrop designs.",
        "layout": "grid-1-wide",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-1.webp",
            "name": "Backdrop Design-1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-2.webp",
            "name": "Backdrop Design-2"
          }
        ]
      },
      {
        "title": "Social Media Campaign Series & Track Announcements",
        "description": "Registration drives, track releases, and social media campaign posts.",
        "layout": "grid-3-col",
        "images": [
          {
            "url": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Social%20Media%20Post%20-1.webp",
            "name": "Social Media Post -1"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Social%20Media%20Post%20-2.webp",
            "name": "Social Media Post -2"
          },
          {
            "url": "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Social%20Media%20Post%20-3.webp",
            "name": "Social Media Post -3"
          }
        ]
      }
    ]
  }
];

export const FEATURED_PROJECT_IDS = [
  "project-uiux-fundbridge",
  "project-uiux-alumnet",
  "project-event-cndb2026",
  "project-event-nasa2024",
  "project-uiux-graphland",
] as const;

export const MARQUEE_CRAFT_TAGS = [
  "FIGMA",
  "UI/UX",
  "NEXT.JS",
  "THREE.JS",
  "HCI RESEARCH",
  "DESIGN SYSTEMS",
  "PGXR STUDIO",
  "EVENT BRANDING",
  "MOTION",
  "BLENDER",
  "REACT",
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    pill: "Step 01",
    title: "Research & HCI.",
    description:
      "Every product begins with human-centered research, usability testing, and accessible information architecture rooted in Computer Science.",
    metricLabel: "Method",
    metricValue: "Human-Centered Design & Usability",
    previewProjectId: "project-uiux-fundbridge",
    previewTag: "FundBridge · Fintech Portal",
  },
  {
    number: "02",
    pill: "02",
    title: "Interfaces & Identity.",
    description:
      "Translating complex flows into structured design systems, responsive web portals, and cohesive national conference identities in Figma & Illustrator.",
    metricLabel: "Craft",
    metricValue: "20+ Shipped Portals & Campaigns",
    previewProjectId: "project-uiux-alumnet",
    previewTag: "Alumnet · Community Ecosystem",
  },
  {
    number: "03",
    pill: "03",
    title: "Code, Motion & Scale.",
    description:
      "Bringing interfaces to life with React, Three.js 3D simulations, motion graphics, and production front-end engineering that scales to thousands.",
    metricLabel: "Reach",
    metricValue: "3,000+ Event & Product Users",
    previewProjectId: "project-event-cndb2026",
    previewTag: "Cloud Native Days Bangladesh 2026",
  },
] as const;

export const IMPACT_STATS = [
  {
    eyebrow: "Client & studio deliveries",
    value: "20+",
    numericTarget: 20,
    suffix: "+",
    detail: "UI/UX portals, brand systems & event campaigns across PGXR Studio & Graphland.",
  },
  {
    eyebrow: "Creative team led at BUCC",
    value: "100+",
    numericTarget: 100,
    suffix: "+",
    detail: "Directed BRAC University Computer Club creative wing across 1,000+ attendee events.",
  },
  {
    eyebrow: "Conference & hackathon reach",
    value: "3,000+",
    numericTarget: 3000,
    suffix: "+",
    detail: "Visual identities for NASA Space Apps, Cloud Native Days & KCD Dhaka.",
  },
] as const;

export const EXPERIENCE_HONORS = [
  {
    name: "Graphland,",
    role: "UI/UX Designer",
    period: "Dec 2025 – Jun 2026 · Remote",
    summary:
      "Designed accessible web and mobile interfaces from product requirements; partnered with engineers on reusable component systems and usability iterations.",
    previewImage: "/sites/pritom/works/UI%20Design/Graphland/LANDING.webp",
    tag: "Product UI/UX",
  },
  {
    name: "PGXR Studio,",
    role: "Founder & Creative Director",
    period: "Nov 2020 – Present · Dhaka",
    summary:
      "Independent creative studio delivering brand identity, UI/UX, motion graphics, and social design for 20+ local and international clients.",
    previewImage: "/sites/pritom/works/UI%20Design/FundBridge/Landing%20Page.webp",
    tag: "Founder · 20+ Clients",
  },
  {
    name: "BUCC Creative,",
    role: "Director of Creative",
    period: "Dec 2024 – Feb 2026 · BRAC University",
    summary:
      "Led a 100+ member creative team and directed event visuals, recruitment campaigns, and hackathons for 1,000+ university attendees.",
    previewImage:
      "/sites/pritom/works/Social%20Media/BRAC%20University%20Computer%20Club%20Social%20Media%20Design/BRAC-University-Computer-Club%20Cover.webp",
    tag: "100+ Team Led",
  },
  {
    name: "CNCF Bangladesh,",
    role: "Lead Designer",
    period: "2024 – 2026 · National Conferences",
    summary:
      "Crafted official identities, stage backdrops, speaker systems, and sponsor collateral for Cloud Native Days Bangladesh 2026 and KCD Dhaka & Chattogram 2024.",
    previewImage:
      "/sites/pritom/works/Event%20Branding/Cloud%20Native%20Days%20Bangladesh%202026/Socials/CNDB26%20Call%20for%20speaker%201.webp",
    tag: "Lead Designer",
  },
  {
    name: "NASA Space Apps & GenVote,",
    role: "Volunteer Designer & Hackathon Finalist",
    period: "2024 – 2026 · Civic & Tech Innovation",
    summary:
      "Designed auditorium backdrops for 3,000+ NASA Space Apps Bangladesh participants; Top Finalist at GenVote Hackathon 2025 with the Bangladesh 3D Voting Simulator (Three.js + Blender).",
    previewImage:
      "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-1.webp",
    tag: "3D & Civic Tech",
  },
] as const;

export const PORTFOLIO_FAQS = [
  {
    question: "What services do you offer for startups and product teams?",
    answer:
      "I design end-to-end web and mobile interfaces, SaaS dashboards, scalable Figma design systems, interactive prototypes, front-end React/Next.js builds, motion graphics, and full event branding identities through PGXR Studio.",
  },
  {
    question: "What is your technical and design tool stack?",
    answer:
      "For design and motion: Figma, Adobe Illustrator, Photoshop, After Effects, Premiere Pro, and Blender. For engineering and interactive prototypes: TypeScript, React, Next.js, Three.js, Tailwind CSS, Node.js, Flutter, Firebase, and Supabase.",
  },
  {
    question: "How does your Computer Science & HCI background shape your design?",
    answer:
      "Completing my B.Sc. in Computer Science & Engineering at BRAC University (2022–2026) means I design with real engineering constraints, accessibility standards, usability testing, and clean component architecture in mind—bridging Figma handoff directly to production code.",
  },
  {
    question: "Are you available for full-time roles, freelance, or studio collaborations?",
    answer:
      "Yes — I'm open to UI/UX Product Designer roles (remote or Dhaka-based) as well as select freelance product, web, and event branding engagements via PGXR Studio.",
  },
  {
    question: "Can I view your full CV and external design profiles?",
    answer:
      "Absolutely. You can download my PDF resume directly from the top navigation or footer, or explore live repositories and shots on GitHub, Behance, Dribbble, and LinkedIn.",
  },
] as const;

export const SOCIAL_LINKS = {
  email: "pritommondal05@gmail.com",
  phone: "+880 1791 634186",
  location: "Dhaka, Bangladesh",
  linkedin: "https://www.linkedin.com/in/pritommondal/",
  github: "https://github.com/pritommondal05",
  behance: "https://behance.net/pritommondal",
  dribbble: "https://dribbble.com/pritommondal",
  twitter: "https://twitter.com/pritommondal",
  resume: "/sites/pritom/Pritom-Mondal-Resume.pdf",
  portrait: "/sites/pritom/pritom-portrait.webp",
  logo: "/sites/pritom/pritom-logo.png",
} as const;
