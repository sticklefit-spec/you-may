import type { CategoryNode } from "../types";

/**
 * The fourteen top-level headings of the late-1990s Yahoo! Directory,
 * with the classic subcategories and @ cross-references underneath.
 */
export const categoryTree: CategoryNode[] = [
  {
    name: "Arts & Humanities",
    slug: "arts-and-humanities",
    description: "Literature, museums, design, and the performing arts.",
    children: [
      {
        name: "Architecture",
        slug: "architecture",
        description: "Buildings, architects, and the places they designed.",
      },
      {
        name: "Design Arts",
        slug: "design-arts",
        description: "Graphic design, industrial design, and the visual trades.",
      },
      { name: "History", slug: "history", see: "social-science/history" },
      {
        name: "Humanities",
        slug: "humanities",
        description: "Philosophy, classics, and the study of human culture.",
      },
      {
        name: "Literature",
        slug: "literature",
        description: "Books, poetry, and the classics of the written word.",
      },
      {
        name: "Museums",
        slug: "museums",
        description: "Art museums and collections open to the public.",
      },
      { name: "Music", slug: "music", see: "entertainment/music" },
      {
        name: "Performing Arts",
        slug: "performing-arts",
        description: "Theater, opera, dance, and the stage.",
      },
      {
        name: "Photography",
        slug: "photography",
        description: "Photographers, archives, and the history of the camera.",
      },
      {
        name: "Visual Arts",
        slug: "visual-arts",
        description: "Painting, sculpture, and galleries of the visual arts.",
      },
    ],
  },
  {
    name: "Business & Economy",
    slug: "business-and-economy",
    description: "Companies, markets, jobs, and trade.",
    children: [
      {
        name: "Companies",
        slug: "companies",
        description: "Firms that shaped commerce in the late twentieth century.",
      },
      { name: "Economics", slug: "economics", see: "social-science/economics" },
      {
        name: "Electronic Commerce",
        slug: "electronic-commerce",
        description: "Shops, auctions, and classifieds that grew up on the web.",
      },
      {
        name: "Finance",
        slug: "finance",
        description: "Markets, regulators, and the business press.",
      },
      {
        name: "International Economy",
        slug: "international-economy",
        description: "Global finance, development, and trade.",
      },
      {
        name: "Jobs",
        slug: "jobs",
        description: "Job listings and public employment services.",
      },
      {
        name: "Marketing",
        slug: "marketing",
        description: "Advertising, brands, and the trade press of marketing.",
      },
      {
        name: "Real Estate",
        slug: "real-estate",
        description: "Homes, listings, and the property market.",
      },
      {
        name: "Small Business",
        slug: "small-business",
        description: "Help for people starting and running a small firm.",
      },
      { name: "Taxes", slug: "taxes", see: "government/taxes" },
    ],
  },
  {
    name: "Computers & Internet",
    slug: "computers-and-internet",
    description: "The internet, software, hardware, and the people who build them.",
    children: [
      { name: "Games", slug: "games", see: "recreation-and-sports/games" },
      {
        name: "Hardware",
        slug: "hardware",
        description: "Chips, computers, and the machines on the network.",
      },
      {
        name: "History",
        slug: "history",
        description: "Museums and records of computing.",
      },
      {
        name: "Internet",
        slug: "internet",
        description: "The organizations that keep the internet running.",
        children: [
          {
            name: "Search Engines",
            slug: "search-engines",
            description: "Engines and catalogs that found pages on the early web.",
          },
          {
            name: "WWW",
            slug: "www",
            description: "The World Wide Web: standards, the first site, and the public web.",
          },
        ],
      },
      { name: "News and Media", slug: "news-and-media", see: "news-and-media" },
      {
        name: "Operating Systems",
        slug: "operating-systems",
        description: "Linux, Windows, and the systems computers run on.",
      },
      {
        name: "Programming",
        slug: "programming",
        description: "Languages, publishers, and tools for writing software.",
      },
      {
        name: "Security",
        slug: "security",
        description: "Incident response, cryptography, and digital civil liberties.",
      },
      {
        name: "Software",
        slug: "software",
        description: "Programs, open source, and news about software.",
      },
      {
        name: "Usenet",
        slug: "usenet",
        description: "Newsgroups and the older discussion network.",
      },
    ],
  },
  {
    name: "Education",
    slug: "education",
    description: "Schools, universities, and learning at a distance.",
    children: [
      {
        name: "College and University",
        slug: "college-and-university",
        description: "Universities and colleges around the world.",
      },
      {
        name: "Distance Learning",
        slug: "distance-learning",
        description: "Study from home, the way it was done before broadband.",
      },
      {
        name: "Financial Aid",
        slug: "financial-aid",
        description: "Grants, loans, and college admissions tests.",
      },
      {
        name: "K-12",
        slug: "k-12",
        description: "Schools, classrooms, and education for children.",
      },
      {
        name: "Languages",
        slug: "languages",
        description: "Language catalogs and writing systems of the world.",
      },
      { name: "Libraries", slug: "libraries", see: "reference/libraries" },
      {
        name: "Teaching",
        slug: "teaching",
        description: "Teachers, classrooms, and the profession of education.",
      },
    ],
  },
  {
    name: "Entertainment",
    slug: "entertainment",
    description: "Movies, music, humor, and sites worth a detour.",
    children: [
      {
        name: "Amusement Parks",
        slug: "amusement-parks",
        description: "Theme parks and the companies that run them.",
      },
      {
        name: "Comics and Animation",
        slug: "comics-and-animation",
        description: "Comic books, newspaper strips, and animation.",
      },
      {
        name: "Cool Links",
        slug: "cool-links",
        description: "Sites chosen because they were delightful, odd, or ahead of their time.",
      },
      {
        name: "Humor",
        slug: "humor",
        description: "Satire, comic magazines, and jokes that last.",
      },
      {
        name: "Movies",
        slug: "movies",
        description: "Films, reviews, and the movie business.",
      },
      {
        name: "Music",
        slug: "music",
        description: "Albums, charts, artists, and the music press.",
      },
      { name: "Radio", slug: "radio", see: "news-and-media/radio" },
      {
        name: "TV",
        slug: "tv",
        description: "Television networks and public broadcasting.",
      },
      {
        name: "Weird and Bizarre",
        slug: "weird-and-bizarre",
        description: "Hoaxes, odd claims, and things that need a second look.",
      },
    ],
  },
  {
    name: "Government",
    slug: "government",
    description: "Offices, laws, elections, and public records.",
    children: [
      {
        name: "Agencies",
        slug: "agencies",
        description: "Federal agencies and the services they run.",
      },
      { name: "Countries", slug: "countries", see: "regional/countries" },
      {
        name: "International Organizations",
        slug: "international-organizations",
        description: "Bodies that work across national borders.",
      },
      {
        name: "Law",
        slug: "law",
        description: "Statutes, cases, and legal information.",
      },
      {
        name: "Military",
        slug: "military",
        description: "The armed forces of the United States.",
      },
      {
        name: "Politics",
        slug: "politics",
        description: "Elections, candidates, and coverage of government.",
      },
      {
        name: "Taxes",
        slug: "taxes",
        description: "Tax forms, rules, and the Internal Revenue Service.",
      },
      {
        name: "U.S. Government",
        slug: "us-government",
        description: "The White House, Congress, and the Supreme Court.",
      },
    ],
  },
  {
    name: "Health",
    slug: "health",
    description: "Medicine, public health, and staying well.",
    children: [
      {
        name: "Alternative Medicine",
        slug: "alternative-medicine",
        description: "Research on complementary and alternative care.",
      },
      {
        name: "Diseases",
        slug: "diseases",
        description: "Patient information on major illnesses.",
      },
      {
        name: "Fitness",
        slug: "fitness",
        description: "Exercise, training, and staying active.",
      },
      {
        name: "Medicine",
        slug: "medicine",
        description: "Clinics, research institutes, and medical literature.",
      },
      {
        name: "Mental Health",
        slug: "mental-health",
        description: "Research and support for mental health.",
      },
      {
        name: "Nutrition",
        slug: "nutrition",
        description: "Food, diet, and public nutrition advice.",
      },
      {
        name: "Pharmacy",
        slug: "pharmacy",
        description: "Drug standards and the medicines people take.",
      },
      {
        name: "Public Health",
        slug: "public-health",
        description: "Disease control, food and drug safety, and world health.",
      },
    ],
  },
  {
    name: "News & Media",
    slug: "news-and-media",
    description: "Papers, magazines, broadcasters, and the weather.",
    children: [
      {
        name: "Journalism",
        slug: "journalism",
        description: "The craft and criticism of reporting.",
      },
      {
        name: "Magazines",
        slug: "magazines",
        description: "Weekly and monthly magazines of news, science, and culture.",
      },
      {
        name: "Newspapers",
        slug: "newspapers",
        description: "Daily papers and the newsrooms behind them.",
      },
      {
        name: "Radio",
        slug: "radio",
        description: "Public radio and international broadcasting.",
      },
      {
        name: "TV",
        slug: "tv",
        description: "Television newsrooms and their reporting.",
      },
      {
        name: "Weather",
        slug: "weather",
        description: "Forecasts, warnings, and weather on the web.",
      },
      {
        name: "Wire Services",
        slug: "wire-services",
        description: "The news agencies that file stories for everyone else.",
      },
    ],
  },
  {
    name: "Recreation & Sports",
    slug: "recreation-and-sports",
    description: "Sports, travel, the outdoors, and hobbies.",
    children: [
      {
        name: "Autos",
        slug: "autos",
        description: "Cars, prices, and buying advice.",
      },
      {
        name: "Aviation",
        slug: "aviation",
        description: "Flying, airports, and the history of flight.",
      },
      { name: "Food", slug: "food", see: "society-and-culture/food-and-drink" },
      {
        name: "Games",
        slug: "games",
        description: "Chess, computer games, and the records of play.",
      },
      {
        name: "Hobbies",
        slug: "hobbies",
        description: "Stamps and other pastimes collected by hand.",
      },
      {
        name: "Outdoors",
        slug: "outdoors",
        description: "Parks, trails, and conservation.",
      },
      {
        name: "Pets",
        slug: "pets",
        description: "Dogs, animal welfare, and care for companion animals.",
      },
      {
        name: "Sports",
        slug: "sports",
        description: "Leagues, scores, and the Olympics.",
      },
      {
        name: "Travel",
        slug: "travel",
        description: "Guidebooks and trip planning.",
      },
    ],
  },
  {
    name: "Reference",
    slug: "reference",
    description: "Libraries, facts, maps, and lookup tools.",
    children: [
      {
        name: "Dictionaries",
        slug: "dictionaries",
        description: "Word definitions and dictionary searches.",
      },
      {
        name: "Encyclopedias",
        slug: "encyclopedias",
        description: "Encyclopedias, fact desks, and rumor checks.",
      },
      {
        name: "Libraries",
        slug: "libraries",
        description: "National libraries and digital collections.",
      },
      {
        name: "Maps",
        slug: "maps",
        description: "Map collections and online directions.",
      },
      { name: "Museums", slug: "museums", see: "arts-and-humanities/museums" },
      {
        name: "Phone Numbers",
        slug: "phone-numbers",
        description: "White pages, yellow pages, and directory assistance.",
      },
      {
        name: "Quotations",
        slug: "quotations",
        description: "Famous lines and who said them.",
      },
      {
        name: "Time",
        slug: "time",
        description: "Official time, calendars, and world clocks.",
      },
    ],
  },
  {
    name: "Regional",
    slug: "regional",
    description: "Countries, regions, and U.S. states.",
    children: [
      {
        name: "Cities",
        slug: "cities",
        description: "City governments and civic information.",
      },
      {
        name: "Countries",
        slug: "countries",
        description: "National governments and their public sites.",
      },
      {
        name: "Regions",
        slug: "regions",
        description: "Unions and associations of countries.",
      },
      {
        name: "U.S. States",
        slug: "us-states",
        description: "State governments in the United States.",
      },
    ],
  },
  {
    name: "Science",
    slug: "science",
    description: "The physical world, from cells to spacecraft.",
    children: [
      {
        name: "Astronomy",
        slug: "astronomy",
        description: "Telescopes, the sky, and pictures from space.",
      },
      {
        name: "Biology",
        slug: "biology",
        description: "Life sciences, genomes, and the tree of life.",
      },
      {
        name: "Chemistry",
        slug: "chemistry",
        description: "Elements, compounds, and chemical societies.",
      },
      {
        name: "Computer Science",
        slug: "computer-science",
        description: "Computing research, societies, and preprints.",
      },
      {
        name: "Earth Sciences",
        slug: "earth-sciences",
        description: "The planet, its maps, and its earthquakes.",
      },
      {
        name: "Engineering",
        slug: "engineering",
        description: "Engineering academies and the profession.",
      },
      { name: "Environment", slug: "environment", see: "society-and-culture/environment" },
      {
        name: "Mathematics",
        slug: "mathematics",
        description: "Mathematics reference and integer sequences.",
      },
      {
        name: "Physics",
        slug: "physics",
        description: "Physics societies and the great laboratories.",
      },
      { name: "Psychology", slug: "psychology", see: "social-science/psychology" },
      {
        name: "Space",
        slug: "space",
        description: "Space agencies and missions.",
      },
    ],
  },
  {
    name: "Social Science",
    slug: "social-science",
    description: "History, economics, language, and how people live together.",
    children: [
      {
        name: "Anthropology",
        slug: "anthropology",
        description: "The study of people, cultures, and human origins.",
      },
      {
        name: "Archaeology",
        slug: "archaeology",
        description: "Digs, artifacts, and the magazine of archaeology.",
      },
      {
        name: "Economics",
        slug: "economics",
        description: "Economic research, data, and the census.",
      },
      { name: "Education", slug: "education", see: "education" },
      {
        name: "Geography",
        slug: "geography",
        description: "Maps, places, and geographic reference.",
      },
      {
        name: "History",
        slug: "history",
        description: "Primary sources, documents, and historical memory.",
      },
      {
        name: "Linguistics",
        slug: "linguistics",
        description: "The scientific study of language.",
      },
      {
        name: "Political Science",
        slug: "political-science",
        description: "Politics as a discipline, and money in campaigns.",
      },
      {
        name: "Psychology",
        slug: "psychology",
        description: "The science of mind and behavior.",
      },
      {
        name: "Sociology",
        slug: "sociology",
        description: "Societies, surveys, and social research.",
      },
    ],
  },
  {
    name: "Society & Culture",
    slug: "society-and-culture",
    description: "Culture, belief, the environment, and public causes.",
    children: [
      {
        name: "Cultures",
        slug: "cultures",
        description: "Heritage, folklore festivals, and cultural organizations.",
      },
      {
        name: "Environment",
        slug: "environment",
        description: "Conservation, wildlife, and environmental protection.",
      },
      {
        name: "Food and Drink",
        slug: "food-and-drink",
        description: "Recipes, restaurants, and food on television.",
      },
      {
        name: "Issues and Causes",
        slug: "issues-and-causes",
        description: "Civil liberties and humanitarian aid.",
      },
      {
        name: "Mythology and Folklore",
        slug: "mythology-and-folklore",
        description: "Myths, sacred texts, and folk tales.",
      },
      {
        name: "People",
        slug: "people",
        description: "Biographies and lives worth looking up.",
      },
      { name: "Politics", slug: "politics", see: "government/politics" },
      {
        name: "Religion",
        slug: "religion",
        description: "Faiths, scriptures, and spiritual traditions.",
      },
    ],
  },
];

/** Classic homepage teasers: the first subcategories shown under each heading. */
export const homePicks: Record<string, string[]> = {
  "arts-and-humanities": ["literature", "photography", "architecture"],
  "business-and-economy": ["companies", "finance", "jobs"],
  "computers-and-internet": ["internet", "internet/www", "software", "games"],
  education: ["college-and-university", "k-12", "distance-learning"],
  entertainment: ["cool-links", "movies", "humor", "music"],
  government: ["politics", "agencies", "law", "military"],
  health: ["medicine", "diseases", "fitness", "nutrition"],
  "news-and-media": ["newspapers", "tv", "radio"],
  "recreation-and-sports": ["sports", "travel", "autos", "outdoors"],
  reference: ["libraries", "dictionaries", "phone-numbers"],
  regional: ["countries", "regions", "us-states"],
  science: ["computer-science", "biology", "astronomy", "engineering"],
  "social-science": ["anthropology", "economics", "history", "psychology"],
  "society-and-culture": ["people", "environment", "religion"],
};
