import type { CategoryNode, GoogleEntry } from "../types";

/**
 * Curated reconstruction of a Google-era web index, circa 1998–2000.
 *
 * Google never published its crawl database, and Google never acquired Yahoo.
 * In June 2000 Yahoo chose Google as its default web-search provider, which is
 * why Yahoo results carried "Powered by Google". In March 2000 Google launched
 * the Google Directory on Netscape's Open Directory Project (DMOZ).
 *
 * The pages below are real sites that were on the public web around 1998–2000.
 * Titles, snippets, and categories are original reconstructions in the style of
 * early Google results and the Google Directory. They are not Google's index,
 * not a DMOZ dump, and not affiliated with Google or Yahoo.
 */

function page(
  path: string,
  id: string,
  title: string,
  url: string,
  snippet: string,
  aka?: string[],
): GoogleEntry {
  return { id, path: path.split("/"), title, url, snippet, ...(aka ? { aka } : {}) };
}

function cat(name: string, slug: string, description: string, children?: CategoryNode[]): CategoryNode {
  return children ? { name, slug, description, children } : { name, slug, description };
}

/** Google Directory top-level headings as shown in 2000, drawn from DMOZ. */
export const googleCategoryTree: CategoryNode[] = [
  cat("Arts", "arts", "Movies, music, literature, museums, and the visual arts.", [
    cat("Humanities", "humanities", "Philosophy, classics, and the study of culture."),
    cat("Literature", "literature", "Books, poetry, and texts free to read online."),
    cat("Movies", "movies", "Film databases, reviews, and the Academy."),
    cat("Museums", "museums", "Art museums and public collections."),
    cat("Music", "music", "Artists, charts, and the music press."),
    cat("Performing Arts", "performing-arts", "Theater, opera, and the stage."),
    cat("Photography", "photography", "Photographers and picture archives."),
    cat("Visual Arts", "visual-arts", "Painting, galleries, and design."),
  ]),
  cat("Business", "business", "Companies, markets, jobs, and trade.", [
    cat("Companies", "companies", "Firms that defined late-1990s commerce."),
    cat("E-Commerce", "e-commerce", "Shops and auctions that grew up on the web."),
    cat("Employment", "employment", "Job boards and public hiring."),
    cat("Investing", "investing", "Markets, quotes, and the business press."),
    cat("News and Media", "news-and-media", "The business of news and advertising."),
  ]),
  cat("Computers", "computers", "The internet, software, hardware, and open source.", [
    cat("Companies", "companies", "Computer makers and software houses."),
    cat("Hardware", "hardware", "Chips, machines, and devices."),
    cat("Internet", "internet", "Search, standards, and the web itself."),
    cat("Open Source", "open-source", "Free software, Linux, and public forges."),
    cat("Programming", "programming", "Languages, tools, and publishers."),
    cat("Security", "security", "Incident response and digital liberties."),
    cat("Software", "software", "Programs, browsers, and downloads."),
  ]),
  cat("Games", "games", "Video games, chess, and play on the early web.", [
    cat("Board Games", "board-games", "Chess and tabletop play."),
    cat("Online", "online", "Games played through a browser or client."),
    cat("Video Games", "video-games", "PC and console games, news, and databases."),
  ]),
  cat("Health", "health", "Medicine, public health, and staying well.", [
    cat("Alternative", "alternative", "Complementary care and skeptical reviews."),
    cat("Conditions and Diseases", "conditions", "Patient information on major illnesses."),
    cat("Fitness", "fitness", "Exercise and training."),
    cat("Medicine", "medicine", "Clinics, literature, and consumer health."),
    cat("Mental Health", "mental-health", "Research and support."),
    cat("Nutrition", "nutrition", "Food, diet, and public advice."),
    cat("Public Health", "public-health", "Disease control and world health."),
  ]),
  cat("Home", "home", "Cooking, family, gardens, and household money.", [
    cat("Cooking", "cooking", "Recipes and food on the web."),
    cat("Family", "family", "Household life and consumer advice."),
    cat("Gardening", "gardening", "Plants, yards, and home growing."),
    cat("Personal Finance", "personal-finance", "Homes, listings, and household money."),
  ]),
  cat("Kids and Teens", "kids-and-teens", "School, play, and sites made for younger readers.", [
    cat("Arts", "arts", "Museums, books, and making things."),
    cat("Computers", "computers", "Learning machines and the web."),
    cat("Entertainment", "entertainment", "Cartoons, parks, and play."),
    cat("School Time", "school-time", "Homework help and classroom resources."),
  ]),
  cat("News", "news", "Papers, magazines, broadcasters, and the weather.", [
    cat("Magazines", "magazines", "Weeklies and monthlies of news and culture."),
    cat("Newspapers", "newspapers", "Daily papers and newsrooms."),
    cat("Online", "online", "News that lived first on the web."),
    cat("Television", "television", "Broadcast and cable newsrooms."),
    cat("Weather", "weather", "Forecasts and warnings."),
  ]),
  cat("Recreation", "recreation", "Travel, the outdoors, autos, pets, and hobbies.", [
    cat("Autos", "autos", "Cars, prices, and buying advice."),
    cat("Hobbies", "hobbies", "Collecting and pastimes."),
    cat("Humor", "humor", "Satire and comic papers."),
    cat("Outdoors", "outdoors", "Parks, trails, and conservation."),
    cat("Pets", "pets", "Dogs, welfare, and companion animals."),
    cat("Travel", "travel", "Guidebooks and trip planning."),
  ]),
  cat("Reference", "reference", "Libraries, facts, maps, and lookup tools.", [
    cat("Dictionaries", "dictionaries", "Word definitions and dictionary search."),
    cat("Directories", "directories", "Phone books and web catalogs."),
    cat("Education", "education", "Universities and learning at a distance."),
    cat("Encyclopedias", "encyclopedias", "Encyclopedias, fact desks, and rumor checks."),
    cat("Libraries", "libraries", "National libraries and digital collections."),
    cat("Maps", "maps", "Map collections and online directions."),
  ]),
  cat("Regional", "regional", "Countries, cities, and U.S. states.", [
    cat("Cities", "cities", "City governments and civic information."),
    cat("Countries", "countries", "National governments and public sites."),
    cat("Europe", "europe", "European governments and the Union."),
    cat("North America", "north-america", "Canada, Mexico's neighbors, and U.S. states."),
    cat("U.S. States", "us-states", "State governments in the United States."),
  ]),
  cat("Science", "science", "The physical world, from cells to spacecraft.", [
    cat("Astronomy", "astronomy", "Telescopes, the sky, and pictures from space."),
    cat("Biology", "biology", "Life sciences, genomes, and the tree of life."),
    cat("Chemistry", "chemistry", "Elements, compounds, and chemical societies."),
    cat("Earth Sciences", "earth-sciences", "The planet, its maps, and its earthquakes."),
    cat("Math", "math", "Mathematics reference and integer sequences."),
    cat("Physics", "physics", "Physics societies and the great laboratories."),
    cat("Space", "space", "Space agencies and missions."),
    cat("Technology", "technology", "How things work, and the science press."),
  ]),
  cat("Shopping", "shopping", "Stores, auctions, books, and travel booking.", [
    cat("Auctions", "auctions", "Online auctions and classifieds."),
    cat("Books", "books", "Booksellers on the web."),
    cat("Computers", "computers", "Machines and software for sale."),
    cat("General", "general", "Department stores and mass merchants."),
    cat("Travel", "travel", "Tickets, rooms, and trip booking."),
  ]),
  cat("Society", "society", "Belief, history, government, people, and public causes.", [
    cat("Genealogy", "genealogy", "Family history and public records."),
    cat("Government", "government", "Offices, laws, and public records."),
    cat("History", "history", "Documents, memory, and the recent past."),
    cat("Issues", "issues", "Civil liberties and humanitarian aid."),
    cat("People", "people", "Biographies and lives worth looking up."),
    cat("Religion", "religion", "Faiths, scriptures, and spiritual traditions."),
  ]),
  cat("Sports", "sports", "Leagues, scores, and the Olympics.", [
    cat("Baseball", "baseball", "Major League Baseball and the national pastime."),
    cat("Basketball", "basketball", "The NBA and the college game."),
    cat("Football", "football", "The NFL and American football."),
    cat("Hockey", "hockey", "The NHL and the rink."),
    cat("Olympics", "olympics", "The Olympic Games and their records."),
    cat("Soccer", "soccer", "FIFA and the world game."),
  ]),
];

export const googleHomePicks: Record<string, string[]> = {
  arts: ["movies", "music", "literature"],
  business: ["investing", "employment", "e-commerce"],
  computers: ["internet", "software", "open-source"],
  games: ["video-games", "board-games", "online"],
  health: ["medicine", "fitness", "conditions"],
  home: ["cooking", "gardening", "family"],
  "kids-and-teens": ["school-time", "entertainment", "arts"],
  news: ["newspapers", "magazines", "weather"],
  recreation: ["travel", "outdoors", "autos"],
  reference: ["libraries", "dictionaries", "maps"],
  regional: ["countries", "us-states", "cities"],
  science: ["space", "biology", "astronomy"],
  shopping: ["general", "auctions", "books"],
  society: ["history", "religion", "government"],
  sports: ["baseball", "basketball", "soccer"],
};

export const googleEntries: GoogleEntry[] = [
  // Arts
  page("arts/literature", "g-gutenberg", "Project Gutenberg", "https://www.gutenberg.org", "Project Gutenberg. Free eBooks. The first producer of free electronic books. Choose among free epub books, free kindle books, and free audiobooks.", ["gutenberg"]),
  page("arts/literature", "g-shakespeare", "The Complete Works of William Shakespeare", "https://shakespeare.mit.edu", "The Complete Works of William Shakespeare. All of the plays, sonnets, and poems, with search and a glossary of Elizabethan terms.", ["shakespeare"]),
  page("arts/literature", "g-classics", "Internet Classics Archive", "https://classics.mit.edu", "The Internet Classics Archive. 441 works of classical literature by 59 different authors, in English translation, from MIT.", ["classics"]),
  page("arts/literature", "g-poets", "Academy of American Poets", "https://poets.org", "Poets.org. Poems, poets, and essays. The Academy of American Poets, founded in 1934, and the home of National Poetry Month.", ["poetry"]),
  page("arts/literature", "g-bartleby", "Bartleby.com", "https://www.bartleby.com", "Bartleby.com. Great books online. Verse, fiction, reference, and Bartlett's Familiar Quotations, free to search."),
  page("arts/literature", "g-online-books", "The Online Books Page", "https://onlinebooks.library.upenn.edu", "The Online Books Page. An index of thousands of books freely readable on the web, edited at the University of Pennsylvania."),
  page("arts/humanities", "g-perseus", "Perseus Digital Library", "https://www.perseus.tufts.edu", "Perseus Digital Library. Greek and Latin texts, art, and lexica. A Tufts University library of the ancient world.", ["perseus"]),
  page("arts/humanities", "g-sep", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu", "Stanford Encyclopedia of Philosophy. Peer-reviewed essays in philosophy, free to read. Founded at Stanford in 1995.", ["philosophy", "sep"]),
  page("arts/movies", "g-imdb", "Internet Movie Database", "https://www.imdb.com", "IMDb. The Internet Movie Database. Search movies, TV, actors, and crew. User ratings, trivia, and showtimes.", ["imdb", "internet movie database"]),
  page("arts/movies", "g-ebert", "Roger Ebert", "https://www.rogerebert.com", "Roger Ebert. Movie reviews from the Chicago Sun-Times critic. Star ratings, essays, and the answer man."),
  page("arts/movies", "g-oscars", "Academy of Motion Picture Arts and Sciences", "https://www.oscars.org", "Oscars.org. The Academy of Motion Picture Arts and Sciences. Awards, history, and the Academy Film Archive."),
  page("arts/movies", "g-rottentomatoes", "Rotten Tomatoes", "https://www.rottentomatoes.com", "Rotten Tomatoes. Movie and TV reviews. The Tomatometer aggregates critic scores. Launched in 1998.", ["tomatometer"]),
  page("arts/movies", "g-hollywood", "Hollywood.com", "https://www.hollywood.com", "Hollywood.com. Movie news, showtimes, celebrity coverage, and box office from the entertainment site."),
  page("arts/music", "g-allmusic", "All Music Guide", "https://www.allmusic.com", "All Music Guide. Album reviews, artist biographies, and a catalog of popular and classical recordings.", ["amg", "allmusic"]),
  page("arts/music", "g-rollingstone", "Rolling Stone", "https://www.rollingstone.com", "Rolling Stone. Music news, reviews, and culture. The magazine founded in 1967, now on the web."),
  page("arts/music", "g-billboard", "Billboard", "https://www.billboard.com", "Billboard. Charts, music news, and the Hot 100. The trade paper of the recording industry."),
  page("arts/music", "g-mtv", "MTV", "https://www.mtv.com", "MTV.com. Music videos, news, and television from the cable network that launched in 1981."),
  page("arts/museums", "g-met", "The Metropolitan Museum of Art", "https://www.metmuseum.org", "The Metropolitan Museum of Art. New York. Explore the collection, exhibitions, and the Met's timeline of art history.", ["metropolitan museum"]),
  page("arts/museums", "g-moma", "The Museum of Modern Art", "https://www.moma.org", "MoMA. The Museum of Modern Art, New York. Painting, sculpture, design, photography, and film.", ["moma"]),
  page("arts/museums", "g-louvre", "The Louvre", "https://www.louvre.fr", "Musée du Louvre. Paris. The Mona Lisa, antiquities, and the palace museum on the Right Bank."),
  page("arts/museums", "g-british-museum", "The British Museum", "https://www.britishmuseum.org", "The British Museum. London. World history and culture, from the Rosetta Stone to the Enlightenment Gallery."),
  page("arts/museums", "g-tate", "Tate", "https://www.tate.org.uk", "Tate. British and international modern art. Tate Britain, Tate Modern, and the national collection online."),
  page("arts/museums", "g-guggenheim", "Solomon R. Guggenheim Museum", "https://www.guggenheim.org", "Guggenheim. The Frank Lloyd Wright museum on Fifth Avenue, and the Guggenheim collections in Venice and Bilbao."),
  page("arts/museums", "g-smithsonian", "Smithsonian Institution", "https://www.si.edu", "Smithsonian Institution. Museums of art, history, science, and the National Zoo. The United States' museum complex."),
  page("arts/photography", "g-magnum", "Magnum Photos", "https://www.magnumphotos.com", "Magnum Photos. The photographers' cooperative founded in 1947. Documentary pictures and the Magnum archive."),
  page("arts/performing-arts", "g-playbill", "Playbill", "https://www.playbill.com", "Playbill. Broadway and theater news, listings, and the magazine in your playbill at the show."),
  page("arts/performing-arts", "g-kennedy-center", "The Kennedy Center", "https://www.kennedy-center.org", "The Kennedy Center. Washington's national cultural center. Theater, music, dance, and the National Symphony."),
  page("arts/visual-arts", "g-nga", "National Gallery of Art", "https://www.nga.gov", "National Gallery of Art. Washington. Paintings, sculpture, and works on paper, with a growing online collection."),
  page("arts/visual-arts", "g-webmuseum", "WebMuseum, Paris", "https://www.ibiblio.org/wm/", "WebMuseum, Paris. Famous paintings and artist biographies. One of the first art galleries on the World Wide Web.", ["webmuseum"]),
  page("arts/visual-arts", "g-aiga", "AIGA", "https://www.aiga.org", "AIGA. The professional association for design. Graphic design, visual culture, and the design profession.", ["graphic design"]),

  // Business
  page("business/companies", "g-ibm", "IBM", "https://www.ibm.com", "IBM. International Business Machines. Servers, software, services, and research from the company that built the mainframe era.", ["international business machines"]),
  page("business/companies", "g-ge", "General Electric", "https://www.ge.com", "GE. General Electric. Aircraft engines, power, medical systems, and a century of industrial products.", ["general electric"]),
  page("business/companies", "g-ford", "Ford Motor Company", "https://www.ford.com", "Ford. Cars, trucks, and SUVs from the automaker Henry Ford founded in 1903."),
  page("business/companies", "g-sony", "Sony", "https://www.sony.com", "Sony. Electronics, music, pictures, and the Walkman company. PlayStation, Trinitron, and consumer audio."),
  page("business/companies", "g-coca-cola", "The Coca-Cola Company", "https://www.coca-colacompany.com", "The Coca-Cola Company. Brands, history, and the beverage business behind Coca-Cola."),
  page("business/e-commerce", "g-amazon", "Amazon.com", "https://www.amazon.com", "Amazon.com. Earth's biggest bookstore, and more. Books, music, video, and gifts. Opened on the web in 1995.", ["amazon"]),
  page("business/e-commerce", "g-ebay", "eBay", "https://www.ebay.com", "eBay. Online auctions. Buy and sell almost anything. Started in 1995 as AuctionWeb.", ["auctionweb"]),
  page("business/e-commerce", "g-craigslist", "Craigslist", "https://www.craigslist.org", "Craigslist. Local classifieds for jobs, housing, and for sale. Started in San Francisco in 1995."),
  page("business/employment", "g-monster", "Monster.com", "https://www.monster.com", "Monster.com. The job board. Search openings, post a resume, and find career advice. Online since 1994.", ["monster board"]),
  page("business/employment", "g-hotjobs", "HotJobs", "https://hotjobs.yahoo.com", "HotJobs. Job search and recruiting. One of the first large employment sites on the commercial web."),
  page("business/employment", "g-usajobs", "USAJOBS", "https://www.usajobs.gov", "USAJOBS. The official job site of the United States federal government."),
  page("business/investing", "g-sec", "U.S. Securities and Exchange Commission", "https://www.sec.gov", "SEC. The U.S. Securities and Exchange Commission. EDGAR filings, investor education, and market regulation.", ["edgar", "sec"]),
  page("business/investing", "g-fed", "Federal Reserve Board", "https://www.federalreserve.gov", "Federal Reserve Board. Monetary policy, banking supervision, and economic releases from the U.S. central bank.", ["federal reserve"]),
  page("business/investing", "g-wsj", "The Wall Street Journal", "https://www.wsj.com", "The Wall Street Journal. Business news, markets, and opinion from Dow Jones.", ["wall street journal"]),
  page("business/investing", "g-bloomberg", "Bloomberg", "https://www.bloomberg.com", "Bloomberg. Markets, business news, and the data that sat on trading desks through the 1990s."),
  page("business/investing", "g-yahoo-finance", "Yahoo! Finance", "https://finance.yahoo.com", "Yahoo! Finance. Stock quotes, charts, portfolios, and market news. A staple of late-1990s investing on the web."),
  page("business/investing", "g-fool", "The Motley Fool", "https://www.fool.com", "The Motley Fool. Investment advice, Fool portfolios, and personal finance written for individual investors."),
  page("business/investing", "g-nasdaq", "Nasdaq", "https://www.nasdaq.com", "Nasdaq. Stock quotes, market activity, and news from the electronic stock market."),
  page("business/investing", "g-nyse", "New York Stock Exchange", "https://www.nyse.com", "NYSE. The New York Stock Exchange. Listed companies, market data, and the trading floor on Wall Street.", ["nyse"]),
  page("business/investing", "g-fortune", "Fortune", "https://fortune.com", "Fortune. Business magazine. The Fortune 500, company rankings, and reporting on corporate America."),
  page("business/investing", "g-forbes", "Forbes", "https://www.forbes.com", "Forbes. Business news, billionaire lists, and commentary on companies and markets."),
  page("business/news-and-media", "g-adage", "Ad Age", "https://adage.com", "Advertising Age. The trade paper of advertising, marketing, and the media business.", ["advertising age"]),
  page("business/news-and-media", "g-worldbank", "The World Bank", "https://www.worldbank.org", "The World Bank. Development finance, country data, and research on poverty and growth."),
  page("business/news-and-media", "g-imf", "International Monetary Fund", "https://www.imf.org", "IMF. The International Monetary Fund. Exchange rates, surveillance, and the world economy.", ["imf"]),
  page("business/employment", "g-sba", "U.S. Small Business Administration", "https://www.sba.gov", "SBA. Loans, counseling, and contracting help for small businesses in the United States.", ["small business administration"]),

  // Computers
  page("computers/internet", "g-google", "Google", "https://www.google.com", "Google. Search the web. The search engine founded in 1998 by Larry Page and Sergey Brin, ranked by PageRank.", ["pagerank"]),
  page("computers/internet", "g-yahoo", "Yahoo!", "https://www.yahoo.com", "Yahoo! The directory and portal started in 1994 by Jerry Yang and David Filo. Categories, mail, and search.", ["yahoo directory"]),
  page("computers/internet", "g-altavista", "AltaVista", "https://www.altavista.com", "AltaVista. Search the web. The Digital Equipment search engine that indexed a large share of the late-1990s web.", ["alta vista"]),
  page("computers/internet", "g-lycos", "Lycos", "https://www.lycos.com", "Lycos. Search, mail, and the Lycos 50. A catalog and search engine from Carnegie Mellon, on the web since 1994."),
  page("computers/internet", "g-excite", "Excite", "https://www.excite.com", "Excite. Search, news, and personalization. One of the portal search engines of the late 1990s."),
  page("computers/internet", "g-webcrawler", "WebCrawler", "https://www.webcrawler.com", "WebCrawler. Search the web. One of the first crawler-based search engines, launched in 1994."),
  page("computers/internet", "g-dogpile", "Dogpile", "https://www.dogpile.com", "Dogpile. Meta-search. Fetch results from several engines at once, a popular trick of the late-1990s web."),
  page("computers/internet", "g-ask", "Ask Jeeves", "https://www.ask.com", "Ask Jeeves. Ask a question in plain English. The butler search engine of the late 1990s.", ["ask jeeves", "jeeves"]),
  page("computers/internet", "g-dmoz", "Open Directory Project", "https://curlie.org", "Open Directory Project. A volunteer catalog of the web, started in 1998 as Gnuhoo and later known as DMOZ.", ["dmoz", "odp", "open directory"]),
  page("computers/internet", "g-w3c", "World Wide Web Consortium", "https://www.w3.org", "W3C. The World Wide Web Consortium. HTML, CSS, HTTP, and the standards of the web. Founded in 1994.", ["w3c", "html"]),
  page("computers/internet", "g-cern-www", "The Birth of the Web", "https://home.cern/science/computing/the-birth-of-the-web", "CERN. Where the Web was born. Tim Berners-Lee's account of the first website and the World Wide Web.", ["first website", "info.cern.ch"]),
  page("computers/internet", "g-ietf", "Internet Engineering Task Force", "https://www.ietf.org", "IETF. Internet standards and RFCs. The open process that writes the protocols of the internet.", ["rfc", "ietf"]),
  page("computers/internet", "g-isoc", "Internet Society", "https://www.internetsociety.org", "Internet Society. An open internet since 1992. Policy, standards support, and the history of the network.", ["isoc"]),
  page("computers/internet", "g-icann", "ICANN", "https://www.icann.org", "ICANN. Domain names and address numbers. Coordinates the internet's unique identifiers.", ["icann"]),
  page("computers/internet", "g-slashdot", "Slashdot", "https://slashdot.org", "Slashdot. News for nerds. Stuff that matters. Founded in 1997, the early web's town square for technical stories."),
  page("computers/open-source", "g-kernel", "The Linux Kernel Archives", "https://www.kernel.org", "The Linux Kernel Archives. Source code for the Linux kernel, started by Linus Torvalds in 1991.", ["linux", "kernel"]),
  page("computers/open-source", "g-linux-org", "Linux Online", "https://www.linux.org", "Linux.org. News, documentation, and links for the Linux operating system and the free software community.", ["linux"]),
  page("computers/open-source", "g-debian", "Debian", "https://www.debian.org", "Debian. The universal operating system. A community Linux distribution founded in 1993.", ["linux"]),
  page("computers/open-source", "g-redhat", "Red Hat", "https://www.redhat.com", "Red Hat. Linux for the enterprise. The commercial Linux company founded in 1993.", ["linux"]),
  page("computers/open-source", "g-gnu", "GNU Project", "https://www.gnu.org", "GNU. Free software. The GNU Project, announced by Richard Stallman in 1983, and the Free Software Foundation.", ["free software", "fsf"]),
  page("computers/open-source", "g-apache", "Apache HTTP Server", "https://httpd.apache.org", "Apache HTTP Server. The open-source web server that powered much of the 1990s internet.", ["apache"]),
  page("computers/open-source", "g-sourceforge", "SourceForge", "https://sourceforge.net", "SourceForge. Find, create, and publish open source software. The project forge opened in 1999."),
  page("computers/open-source", "g-freshmeat", "freshmeat", "https://freshmeat.sourceforge.net", "freshmeat. Daily releases of Unix and cross-platform software. The release index of the open-source 1990s."),
  page("computers/open-source", "g-freebsd", "The FreeBSD Project", "https://www.freebsd.org", "FreeBSD. An advanced Unix-like operating system, descended from Berkeley Unix."),
  page("computers/open-source", "g-gnome", "GNOME", "https://www.gnome.org", "GNOME. The free desktop for Linux and Unix. Started in 1997 as a GNU desktop project."),
  page("computers/open-source", "g-kde", "KDE", "https://kde.org", "KDE. The K Desktop Environment. A free graphical desktop for Unix, started in 1996."),
  page("computers/software", "g-mozilla", "Mozilla", "https://www.mozilla.org", "Mozilla. The open-source browser project spun out of Netscape in 1998. Home of the Gecko engine.", ["netscape"]),
  page("computers/software", "g-netscape", "Netscape", "https://www.netscape.com", "Netscape. The browser company that took the web public. Navigator, Netcenter, and the late-1990s portal."),
  page("computers/software", "g-microsoft", "Microsoft", "https://www.microsoft.com", "Microsoft. Windows, Office, and Internet Explorer. The company that put a PC on a great many 1990s desks.", ["windows"]),
  page("computers/software", "g-adobe", "Adobe", "https://www.adobe.com", "Adobe. Photoshop, Acrobat, and PostScript. The company behind PDF and much of 1990s desktop publishing.", ["pdf", "photoshop"]),
  page("computers/software", "g-real", "RealNetworks", "https://www.real.com", "RealNetworks. RealPlayer and streaming audio and video. The RealAudio player of the dial-up years.", ["realplayer", "realaudio"]),
  page("computers/software", "g-download", "Download.com", "https://download.cnet.com", "Download.com. Free software downloads. Shareware, freeware, and utilities from CNET.", ["cnet download"]),
  page("computers/software", "g-tucows", "Tucows", "https://www.tucows.com", "Tucows. The software library. Cow ratings for internet downloads since 1993."),
  page("computers/software", "g-winamp", "Winamp", "https://www.winamp.com", "Winamp. It really whips the llama's ass. The MP3 player Nullsoft released in 1997.", ["mp3 player"]),
  page("computers/programming", "g-python", "Python", "https://www.python.org", "Python. The programming language created by Guido van Rossum. Documentation, downloads, and the PSF."),
  page("computers/programming", "g-perl", "Perl", "https://www.perl.org", "Perl. The Practical Extraction and Report Language. Scripts, CPAN, and the glue of the early web.", ["cpan"]),
  page("computers/programming", "g-php", "PHP", "https://www.php.net", "PHP. Hypertext Preprocessor. The web scripting language that grew up with personal home pages."),
  page("computers/programming", "g-oreilly", "O'Reilly Media", "https://www.oreilly.com", "O'Reilly. Computer books, conferences, and the animal covers that sat beside 1990s monitors.", ["oreilly"]),
  page("computers/programming", "g-mysql", "MySQL", "https://www.mysql.com", "MySQL. The open-source database. Fast SQL for the web, popular with PHP sites in the late 1990s."),
  page("computers/programming", "g-postgresql", "PostgreSQL", "https://www.postgresql.org", "PostgreSQL. The open-source object-relational database, descended from the Berkeley POSTGRES project."),
  page("computers/hardware", "g-intel", "Intel", "https://www.intel.com", "Intel. Processors, chipsets, and the Pentium generation inside a great many personal computers.", ["pentium"]),
  page("computers/hardware", "g-apple", "Apple", "https://www.apple.com", "Apple. Macintosh computers, and the iMac that arrived in 1998.", ["macintosh", "imac"]),
  page("computers/hardware", "g-dell", "Dell", "https://www.dell.com", "Dell. Computers direct. Build and buy PCs online from the company Michael Dell started in a dorm room."),
  page("computers/hardware", "g-hp", "Hewlett-Packard", "https://www.hp.com", "HP. Printers, PCs, and test equipment from Hewlett-Packard.", ["hewlett packard"]),
  page("computers/hardware", "g-palm", "Palm", "https://www.palm.com", "Palm. Handheld computers. The PalmPilot and Palm OS organizers of the late 1990s.", ["palmpilot"]),
  page("computers/hardware", "g-cisco", "Cisco Systems", "https://www.cisco.com", "Cisco. Networking hardware and IOS. Routers and switches that carried much of the 1990s internet."),
  page("computers/companies", "g-sun", "Sun Microsystems", "https://www.sun.com", "Sun Microsystems. The network is the computer. Solaris, SPARC, and Java.", ["java", "solaris"]),
  page("computers/companies", "g-computer-history", "Computer History Museum", "https://computerhistory.org", "Computer History Museum. Machines, software, and stories from the history of computing."),
  page("computers/security", "g-cert", "CERT Coordination Center", "https://www.cert.org", "CERT. Internet security incident response at Carnegie Mellon.", ["cert"]),
  page("computers/security", "g-eff", "Electronic Frontier Foundation", "https://www.eff.org", "EFF. Digital civil liberties. Founded in 1990, essential reading once the web arrived.", ["eff"]),
  page("computers/security", "g-securityfocus", "SecurityFocus", "https://www.securityfocus.com", "SecurityFocus. Vulnerability database, BugTraq, and security news for administrators.", ["bugtraq"]),
  page("computers/security", "g-nmap", "Nmap", "https://nmap.org", "Nmap. Network mapper. The free security scanner Fyodor released in 1997."),
  page("computers/security", "g-2600", "2600: The Hacker Quarterly", "https://www.2600.com", "2600. The Hacker Quarterly. The magazine of the hacker community, in print since 1984.", ["2600"]),

  // Games
  page("games/video-games", "g-mobygames", "MobyGames", "https://www.mobygames.com", "MobyGames. A catalog of computer and video games, with credits, screenshots, and release history."),
  page("games/video-games", "g-ign", "IGN", "https://www.ign.com", "IGN. Imagine Games Network. Video game news, reviews, and walkthroughs. Online since 1996."),
  page("games/video-games", "g-gamespot", "GameSpot", "https://www.gamespot.com", "GameSpot. Video game news, reviews, and previews for PC and consoles."),
  page("games/video-games", "g-gamefaqs", "GameFAQs", "https://gamefaqs.gamespot.com", "GameFAQs. Game guides, FAQs, and walkthroughs contributed by players. Started in 1995.", ["game faqs"]),
  page("games/video-games", "g-nintendo", "Nintendo", "https://www.nintendo.com", "Nintendo. N64, Game Boy, and the company behind Mario and Zelda."),
  page("games/video-games", "g-playstation", "PlayStation", "https://www.playstation.com", "PlayStation. Sony's console. Games, news, and the machine that defined late-1990s living rooms."),
  page("games/video-games", "g-sega", "SEGA", "https://www.sega.com", "SEGA. Dreamcast, Genesis, and arcade games from the company that fought the console wars."),
  page("games/board-games", "g-uschess", "U.S. Chess Federation", "https://www.uschess.org", "U.S. Chess Federation. Ratings, tournaments, and the national chess organization."),
  page("games/board-games", "g-chessbase", "ChessBase", "https://www.chessbase.com", "ChessBase. Chess news, databases, and software for players and professionals."),
  page("games/online", "g-fics", "Free Internet Chess Server", "https://www.freechess.org", "FICS. Free Internet Chess Server. Play chess online, a fixture of the 1990s internet.", ["fics", "freechess"]),
  page("games/online", "g-icc", "Internet Chess Club", "https://www.chessclub.com", "Internet Chess Club. Play chess online with members worldwide.", ["icc"]),
  page("games/video-games", "g-bluesnews", "Blue's News", "https://www.bluesnews.com", "Blue's News. PC game news, especially first-person shooters, updated daily since the mid-1990s."),

  // Health
  page("health/medicine", "g-medlineplus", "MedlinePlus", "https://medlineplus.gov", "MedlinePlus. Trusted health information from the National Library of Medicine."),
  page("health/medicine", "g-nih", "National Institutes of Health", "https://www.nih.gov", "NIH. The National Institutes of Health. Biomedical research and institutes of the U.S. government.", ["nih"]),
  page("health/medicine", "g-mayo", "Mayo Clinic", "https://www.mayoclinic.org", "Mayo Clinic. Patient care, research, and consumer health information from the Rochester clinic."),
  page("health/medicine", "g-webmd", "WebMD", "https://www.webmd.com", "WebMD. Health information, symptom checks, and medical news for consumers. Online in the late 1990s."),
  page("health/medicine", "g-pubmed", "PubMed", "https://pubmed.ncbi.nlm.nih.gov", "PubMed. Search biomedical literature from MEDLINE and life-science journals.", ["medline"]),
  page("health/conditions", "g-cancer", "American Cancer Society", "https://www.cancer.org", "American Cancer Society. Cancer information, research, and support for patients and families."),
  page("health/conditions", "g-heart", "American Heart Association", "https://www.heart.org", "American Heart Association. Heart disease, stroke, CPR, and prevention."),
  page("health/public-health", "g-cdc", "Centers for Disease Control and Prevention", "https://www.cdc.gov", "CDC. The Centers for Disease Control and Prevention. Outbreaks, vaccines, and public health guidance.", ["cdc"]),
  page("health/public-health", "g-who", "World Health Organization", "https://www.who.int", "WHO. The World Health Organization. Global health, outbreaks, and international public-health guidance.", ["who"]),
  page("health/public-health", "g-fda", "U.S. Food and Drug Administration", "https://www.fda.gov", "FDA. Food, drugs, devices, and safety. The U.S. Food and Drug Administration.", ["fda"]),
  page("health/mental-health", "g-nimh", "National Institute of Mental Health", "https://www.nimh.nih.gov", "NIMH. Research and information on mental illness from the National Institutes of Health.", ["nimh"]),
  page("health/mental-health", "g-nami", "NAMI", "https://www.nami.org", "NAMI. The National Alliance on Mental Illness. Support, education, and advocacy.", ["nami"]),
  page("health/nutrition", "g-nutrition", "Nutrition.gov", "https://www.nutrition.gov", "Nutrition.gov. Food and nutrition information from the U.S. government."),
  page("health/fitness", "g-ace", "American Council on Exercise", "https://www.acefitness.org", "ACE. American Council on Exercise. Fitness certifications, workouts, and exercise science."),
  page("health/alternative", "g-nccih", "National Center for Complementary and Integrative Health", "https://www.nccih.nih.gov", "NCCIH. NIH research on complementary and integrative health practices."),
  page("health/alternative", "g-quackwatch", "Quackwatch", "https://quackwatch.org", "Quackwatch. Your guide to quackery, health fraud, and intelligent decisions. Stephen Barrett, M.D."),
  page("health/alternative", "g-drweil", "DrWeil.com", "https://www.drweil.com", "Dr. Andrew Weil. Integrative medicine, nutrition, and healthy aging from the author of Spontaneous Healing."),
  page("health/medicine", "g-usp", "U.S. Pharmacopeia", "https://www.usp.org", "USP. Drug standards and quality. The U.S. Pharmacopeial Convention."),

  // Home
  page("home/cooking", "g-epicurious", "Epicurious", "https://www.epicurious.com", "Epicurious. Recipes from Gourmet and Bon Appetit. Search ingredients and plan a meal."),
  page("home/cooking", "g-foodnetwork", "Food Network", "https://www.foodnetwork.com", "Food Network. Recipes, chefs, and television cooking from the cable network."),
  page("home/cooking", "g-allrecipes", "Allrecipes", "https://www.allrecipes.com", "Allrecipes. Recipes from home cooks. Ratings, photos, and a community kitchen online since 1997."),
  page("home/cooking", "g-martha", "Martha Stewart", "https://www.marthastewart.com", "Martha Stewart. Cooking, entertaining, crafts, and the home. Living and lifestyle from the magazine and television."),
  page("home/family", "g-bhg", "Better Homes and Gardens", "https://www.bhg.com", "Better Homes and Gardens. Home, garden, recipes, and decorating ideas from the Meredith magazine."),
  page("home/family", "g-hgtv", "HGTV", "https://www.hgtv.com", "HGTV. Home and garden television. Decorating, real estate, and how-to from the cable network."),
  page("home/family", "g-thisoldhouse", "This Old House", "https://www.thisoldhouse.com", "This Old House. Home repair, renovation, and the public-television series."),
  page("home/gardening", "g-garden", "National Gardening Association", "https://garden.org", "National Gardening Association. Plants, kids' gardening, and advice for home growers."),
  page("home/personal-finance", "g-realtor", "Realtor.com", "https://www.realtor.com", "Realtor.com. Home listings and neighborhood information from the real-estate industry."),
  page("home/family", "g-ikea", "IKEA", "https://www.ikea.com", "IKEA. Furniture, kitchens, and the flat-pack catalog, now with a web store."),

  // Kids and Teens
  page("kids-and-teens/school-time", "g-scholastic", "Scholastic", "https://www.scholastic.com", "Scholastic. Books, clubs, and classroom resources for children and teachers."),
  page("kids-and-teens/school-time", "g-kids-ng", "National Geographic Kids", "https://kids.nationalgeographic.com", "National Geographic Kids. Animals, science, and geography for young readers."),
  page("kids-and-teens/school-time", "g-factmonster", "Fact Monster", "https://www.factmonster.com", "Fact Monster. Homework help, almanac facts, and reference for students. From the Information Please almanacs."),
  page("kids-and-teens/school-time", "g-howstuffworks", "HowStuffWorks", "https://www.howstuffworks.com", "HowStuffWorks. Clear explanations of how engines, computers, and everyday things work. Online since 1998."),
  page("kids-and-teens/entertainment", "g-disney", "Disney", "https://www.disney.com", "Disney. Movies, parks, television, and characters from The Walt Disney Company."),
  page("kids-and-teens/entertainment", "g-nick", "Nickelodeon", "https://www.nick.com", "Nickelodeon. Cartoons, games, and television for kids from the cable network."),
  page("kids-and-teens/entertainment", "g-pbskids", "PBS Kids", "https://pbskids.org", "PBS Kids. Public television for children. Shows, games, and activities from PBS."),
  page("kids-and-teens/entertainment", "g-cartoonnetwork", "Cartoon Network", "https://www.cartoonnetwork.com", "Cartoon Network. Cartoons, games, and shows from the cable network launched in 1992."),
  page("kids-and-teens/arts", "g-si-kids", "Smithsonian Education", "https://www.si.edu/educators", "Smithsonian. Museum resources for students and teachers, from art and science to American history."),
  page("kids-and-teens/computers", "g-ajkids", "Ask Jeeves for Kids", "https://www.ajkids.com", "Ask Jeeves for Kids. A filtered question-answering search made for younger users of the late-1990s web.", ["ajkids"]),
  page("kids-and-teens/school-time", "g-edgov", "U.S. Department of Education", "https://www.ed.gov", "ED.gov. The U.S. Department of Education. Policy, grants, and resources for schools."),

  // News
  page("news/newspapers", "g-nyt", "The New York Times", "https://www.nytimes.com", "The New York Times. Breaking news, opinion, and the paper of record, on the web since 1996.", ["new york times"]),
  page("news/newspapers", "g-wapo", "The Washington Post", "https://www.washingtonpost.com", "The Washington Post. National politics, investigations, and news from the capital."),
  page("news/newspapers", "g-guardian", "The Guardian", "https://www.theguardian.com", "The Guardian. News, comment, and culture from the British daily, online as Guardian Unlimited."),
  page("news/newspapers", "g-csmonitor", "The Christian Science Monitor", "https://www.csmonitor.com", "The Christian Science Monitor. International news and a daily paper with a long web edition."),
  page("news/newspapers", "g-usatoday", "USA Today", "https://www.usatoday.com", "USA Today. National news, money, sports, and life from the Gannett daily."),
  page("news/newspapers", "g-latimes", "Los Angeles Times", "https://www.latimes.com", "Los Angeles Times. News from California and the West, with national and world coverage."),
  page("news/magazines", "g-time", "TIME", "https://time.com", "TIME. The weekly newsmagazine. Covers, reporting, and the Person of the Year."),
  page("news/magazines", "g-wired", "WIRED", "https://www.wired.com", "WIRED. Technology, culture, and the digital revolution. The magazine of the 1990s web boom."),
  page("news/magazines", "g-sciam", "Scientific American", "https://www.scientificamerican.com", "Scientific American. Science news and features from the magazine founded in 1845."),
  page("news/magazines", "g-newyorker", "The New Yorker", "https://www.newyorker.com", "The New Yorker. Reporting, fiction, cartoons, and criticism from the weekly magazine."),
  page("news/magazines", "g-salon", "Salon", "https://www.salon.com", "Salon. News, politics, and culture. One of the first web-native magazines, launched in 1995."),
  page("news/magazines", "g-slate", "Slate", "https://slate.com", "Slate. Politics, culture, and commentary. Microsoft's online magazine, launched in 1996."),
  page("news/television", "g-cnn", "CNN", "https://www.cnn.com", "CNN. Breaking news, video, and the cable news network that went on the web in 1995.", ["cnn"]),
  page("news/television", "g-bbc", "BBC", "https://www.bbc.com", "BBC. News, television, and radio from the British Broadcasting Corporation.", ["bbc"]),
  page("news/television", "g-cbsnews", "CBS News", "https://www.cbsnews.com", "CBS News. Broadcast news, 60 Minutes, and reporting from the CBS network."),
  page("news/television", "g-msnbc", "MSNBC", "https://www.msnbc.com", "MSNBC. Cable news and the Microsoft-NBC joint venture that launched in 1996."),
  page("news/television", "g-npr", "NPR", "https://www.npr.org", "NPR. National Public Radio. News, programs, and member stations.", ["npr"]),
  page("news/television", "g-pbs", "PBS", "https://www.pbs.org", "PBS. Public Broadcasting Service. Television, news, and educational programs.", ["pbs"]),
  page("news/weather", "g-nws", "National Weather Service", "https://www.weather.gov", "National Weather Service. Forecasts, warnings, and weather maps from NOAA.", ["weather"]),
  page("news/weather", "g-wunderground", "Weather Underground", "https://www.wunderground.com", "Weather Underground. Forecasts and station data from the University of Michigan weather service, on the web since 1995."),
  page("news/online", "g-reuters", "Reuters", "https://www.reuters.com", "Reuters. International news and markets from the wire service."),
  page("news/online", "g-ap", "Associated Press", "https://apnews.com", "AP. The Associated Press. Wire news used by papers and broadcasters worldwide.", ["associated press"]),
  page("news/online", "g-drudge", "Drudge Report", "https://www.drudgereport.com", "Drudge Report. Links to breaking news. The aggregation page Matt Drudge started in the mid-1990s."),
  page("news/magazines", "g-cjr", "Columbia Journalism Review", "https://www.cjr.org", "Columbia Journalism Review. Criticism and reporting on the press."),

  // Recreation
  page("recreation/travel", "g-lonelyplanet", "Lonely Planet", "https://www.lonelyplanet.com", "Lonely Planet. Travel guides, destinations, and the guidebook publisher started in 1973."),
  page("recreation/travel", "g-fodors", "Fodor's Travel", "https://www.fodors.com", "Fodor's. Travel guides, hotel picks, and destination advice."),
  page("recreation/travel", "g-frommers", "Frommer's", "https://www.frommers.com", "Frommer's. Travel guides and trip planning from the guidebook series Arthur Frommer started."),
  page("recreation/outdoors", "g-nps", "National Park Service", "https://www.nps.gov", "National Park Service. Parks, monuments, and public lands of the United States.", ["national parks"]),
  page("recreation/outdoors", "g-sierra", "Sierra Club", "https://www.sierraclub.org", "Sierra Club. Conservation, outings, and environmental advocacy, founded in 1892."),
  page("recreation/outdoors", "g-rei", "REI", "https://www.rei.com", "REI. Outdoor gear, clothing, and the member cooperative for camping and climbing."),
  page("recreation/autos", "g-edmunds", "Edmunds", "https://www.edmunds.com", "Edmunds. Car prices, reviews, and buying advice. The automotive guide that moved from print to the web."),
  page("recreation/pets", "g-akc", "American Kennel Club", "https://www.akc.org", "AKC. Dog breeds, registration, and events from the American Kennel Club.", ["akc"]),
  page("recreation/pets", "g-hsus", "Humane Society of the United States", "https://www.humanesociety.org", "The Humane Society of the United States. Animal welfare, rescue, and advocacy."),
  page("recreation/hobbies", "g-stamps", "American Philatelic Society", "https://stamps.org", "American Philatelic Society. Stamp collecting, shows, and the hobby of philately."),
  page("recreation/hobbies", "g-faa", "Federal Aviation Administration", "https://www.faa.gov", "FAA. Aviation safety, airports, and pilot resources.", ["faa"]),
  page("recreation/hobbies", "g-airandspace", "National Air and Space Museum", "https://airandspace.si.edu", "National Air and Space Museum. Aircraft, spacecraft, and the history of flight, at the Smithsonian."),
  page("recreation/humor", "g-onion", "The Onion", "https://www.theonion.com", "The Onion. America's Finest News Source. Satire from the weekly that went online in 1996."),
  page("recreation/humor", "g-mad", "MAD Magazine", "https://www.dc.com/mad", "MAD. Satire, Spy vs. Spy, and the usual gang of idiots. The humor magazine founded in 1952."),
  page("recreation/travel", "g-spacejam", "Space Jam", "https://www.spacejam.com", "Space Jam. The 1996 movie site, still online in its original form. A time capsule of mid-1990s web design."),
  page("recreation/hobbies", "g-fogcam", "FogCam", "https://www.fogcam.org", "FogCam. The oldest webcam still running, pointed at San Francisco State since 1994."),

  // Reference
  page("reference/libraries", "g-loc", "Library of Congress", "https://www.loc.gov", "Library of Congress. The nation's library. Catalogs, American Memory, and copyright.", ["library of congress"]),
  page("reference/libraries", "g-archive", "Internet Archive", "https://archive.org", "Internet Archive. Universal access to knowledge. Books, software, and the Wayback Machine, founded in 1996.", ["wayback machine"]),
  page("reference/libraries", "g-nypl", "New York Public Library", "https://www.nypl.org", "New York Public Library. Catalogs, digital collections, and the research libraries."),
  page("reference/dictionaries", "g-mw", "Merriam-Webster", "https://www.merriam-webster.com", "Merriam-Webster. Dictionary and thesaurus. Definitions, word of the day, and usage notes.", ["dictionary"]),
  page("reference/dictionaries", "g-onelook", "OneLook", "https://www.onelook.com", "OneLook. Dictionary search across hundreds of lexicons. Reverse dictionary and wildcard lookup."),
  page("reference/dictionaries", "g-dictionary-com", "Dictionary.com", "https://www.dictionary.com", "Dictionary.com. Definitions, thesaurus, and word of the day. Online since 1995."),
  page("reference/encyclopedias", "g-britannica", "Encyclopaedia Britannica", "https://www.britannica.com", "Britannica. The encyclopedia, online. Articles, biographies, and the reference work founded in 1768."),
  page("reference/encyclopedias", "g-refdesk", "Refdesk", "https://www.refdesk.com", "Refdesk. The single best source for facts on the Net. A densely linked reference desk of the late 1990s."),
  page("reference/encyclopedias", "g-snopes", "Snopes", "https://www.snopes.com", "Snopes. Urban legends, rumors, and folklore. The reference site Barbara and David Mikkelson started in the 1990s.", ["urban legends"]),
  page("reference/encyclopedias", "g-infoplease", "Infoplease", "https://www.infoplease.com", "Infoplease. Almanac, encyclopedia, and atlas. Facts from the Information Please tradition."),
  page("reference/maps", "g-mapquest", "MapQuest", "https://www.mapquest.com", "MapQuest. Maps and driving directions. Print a route, a staple of late-1990s trip planning."),
  page("reference/maps", "g-utexas-maps", "Perry-Castañeda Library Map Collection", "https://maps.lib.utexas.edu", "PCL Map Collection. University of Texas. Online maps of countries, cities, and historical regions."),
  page("reference/directories", "g-whitepages", "Whitepages", "https://www.whitepages.com", "Whitepages. People search and phone listings. Directory assistance on the web."),
  page("reference/directories", "g-yellowpages", "Yellowpages", "https://www.yellowpages.com", "Yellowpages. Business listings, phone numbers, and local search."),
  page("reference/directories", "g-quotations", "The Quotations Page", "https://www.quotationspage.com", "The Quotations Page. Famous quotes and who said them. Search by author or subject."),
  page("reference/directories", "g-brainyquote", "BrainyQuote", "https://www.brainyquote.com", "BrainyQuote. Quotes by author, topic, and popularity."),
  page("reference/education", "g-mit", "Massachusetts Institute of Technology", "https://www.mit.edu", "MIT. Massachusetts Institute of Technology. Research, courses, and the Cambridge campus.", ["mit"]),
  page("reference/education", "g-harvard", "Harvard University", "https://www.harvard.edu", "Harvard University. Cambridge. The university founded in 1636."),
  page("reference/education", "g-stanford", "Stanford University", "https://www.stanford.edu", "Stanford University. Research, admissions, and the campus in Silicon Valley."),
  page("reference/education", "g-berkeley", "University of California, Berkeley", "https://www.berkeley.edu", "UC Berkeley. The University of California's founding campus."),
  page("reference/education", "g-open-ac", "The Open University", "https://www.open.ac.uk", "The Open University. Distance learning from the United Kingdom, teaching at a distance since 1969."),
  page("reference/education", "g-collegeboard", "College Board", "https://www.collegeboard.org", "College Board. SAT, AP, and college planning.", ["sat"]),
  page("reference/libraries", "g-timegov", "Time.gov", "https://www.time.gov", "Time.gov. Official U.S. time from NIST and the U.S. Naval Observatory."),
  page("reference/libraries", "g-timeanddate", "timeanddate.com", "https://www.timeanddate.com", "timeanddate.com. World clocks, calendars, time zones, and converters."),

  // Regional
  page("regional/countries", "g-un", "United Nations", "https://www.un.org", "United Nations. Peace, development, and international law. The UN on the web."),
  page("regional/countries", "g-cia-factbook", "The World Factbook", "https://www.cia.gov/the-world-factbook", "CIA World Factbook. Country profiles, maps, and reference data.", ["world factbook"]),
  page("regional/europe", "g-uk", "GOV.UK", "https://www.gov.uk", "GOV.UK. The United Kingdom government. Departments, services, and public information."),
  page("regional/europe", "g-france", "Gouvernement.fr", "https://www.gouvernement.fr", "Gouvernement.fr. The French government. News, ministries, and public services."),
  page("regional/europe", "g-germany", "Bundesregierung", "https://www.bundesregierung.de", "Bundesregierung. The German federal government. Chancellor, cabinet, and policy."),
  page("regional/europe", "g-europa", "European Union", "https://europa.eu", "Europa. The European Union. Institutions, law, and member states.", ["eu"]),
  page("regional/north-america", "g-canada", "Canada.ca", "https://www.canada.ca", "Canada.ca. The Government of Canada. Services, departments, and public information."),
  page("regional/countries", "g-japan", "Prime Minister of Japan", "https://www.japan.go.jp", "Japan. The Prime Minister's office and Japanese government information."),
  page("regional/countries", "g-australia", "Australia.gov.au", "https://www.australia.gov.au", "Australia.gov.au. Australian government services and information."),
  page("regional/us-states", "g-california", "State of California", "https://www.ca.gov", "CA.gov. The State of California. Agencies, services, and public information."),
  page("regional/us-states", "g-newyork-state", "New York State", "https://www.ny.gov", "NY.gov. New York State government. Agencies, services, and the governor's office."),
  page("regional/us-states", "g-texas", "State of Texas", "https://www.texas.gov", "Texas.gov. The State of Texas. Agencies, services, and public information."),
  page("regional/cities", "g-nyc", "City of New York", "https://www.nyc.gov", "NYC.gov. New York City government. Services, agencies, and civic information."),
  page("regional/cities", "g-chicago", "City of Chicago", "https://www.chicago.gov", "City of Chicago. Municipal government, services, and civic information."),
  page("regional/cities", "g-london", "London.gov.uk", "https://www.london.gov.uk", "London.gov.uk. The Mayor of London and the Greater London Authority."),
  page("regional/countries", "g-asean", "ASEAN", "https://asean.org", "ASEAN. The Association of Southeast Asian Nations."),
  page("regional/countries", "g-au-int", "African Union", "https://au.int", "African Union. The continental union of African states."),

  // Science
  page("science/space", "g-nasa", "NASA", "https://www.nasa.gov", "NASA. National Aeronautics and Space Administration. Missions, astronauts, and space science.", ["nasa"]),
  page("science/space", "g-jpl", "Jet Propulsion Laboratory", "https://www.jpl.nasa.gov", "JPL. NASA's Jet Propulsion Laboratory. Planetary missions, Mars, and deep-space probes.", ["jpl"]),
  page("science/astronomy", "g-hubble", "HubbleSite", "https://hubblesite.org", "HubbleSite. News and images from the Hubble Space Telescope.", ["hubble"]),
  page("science/astronomy", "g-apod", "Astronomy Picture of the Day", "https://apod.nasa.gov", "APOD. Astronomy Picture of the Day. A NASA image and explanation, posted daily since 1995.", ["apod"]),
  page("science/astronomy", "g-space", "Space.com", "https://www.space.com", "Space.com. Space news, skywatching, and astronomy. Launched in 1999."),
  page("science/biology", "g-ncbi", "National Center for Biotechnology Information", "https://www.ncbi.nlm.nih.gov", "NCBI. GenBank, PubMed, and molecular databases from the National Library of Medicine.", ["genbank", "ncbi"]),
  page("science/biology", "g-tolweb", "Tree of Life", "https://tolweb.org", "Tree of Life Web Project. Phylogeny and biodiversity, a collaborative tree of living things."),
  page("science/chemistry", "g-webelements", "WebElements", "https://www.webelements.com", "WebElements. The periodic table on the web. Element data from Mark Winter, online since 1993."),
  page("science/chemistry", "g-rsc", "Royal Society of Chemistry", "https://www.rsc.org", "Royal Society of Chemistry. Chemistry publishing, education, and the professional society."),
  page("science/technology", "g-arxiv", "arXiv", "https://arxiv.org", "arXiv. Open e-prints in physics, mathematics, and computer science. Started at Los Alamos in 1991.", ["xxx.lanl.gov"]),
  page("science/earth-sciences", "g-usgs", "U.S. Geological Survey", "https://www.usgs.gov", "USGS. Maps, geology, water, and hazards from the U.S. Geological Survey.", ["usgs"]),
  page("science/earth-sciences", "g-quake", "USGS Earthquake Hazards", "https://earthquake.usgs.gov", "USGS Earthquake Hazards Program. Recent earthquakes, maps, and hazard information."),
  page("science/math", "g-mathworld", "MathWorld", "https://mathworld.wolfram.com", "MathWorld. Eric Weisstein's mathematics encyclopedia, hosted by Wolfram."),
  page("science/math", "g-oeis", "OEIS", "https://oeis.org", "OEIS. The On-Line Encyclopedia of Integer Sequences. Neil Sloane's sequence database.", ["integer sequences"]),
  page("science/physics", "g-aps", "American Physical Society", "https://www.aps.org", "American Physical Society. Physics journals, meetings, and the professional society."),
  page("science/physics", "g-cern", "CERN", "https://home.cern", "CERN. The European laboratory for particle physics. Accelerators, experiments, and the home of the web.", ["cern"]),
  page("science/technology", "g-exploratorium", "Exploratorium", "https://www.exploratorium.edu", "Exploratorium. The museum of science, art, and human perception in San Francisco. Online since 1993."),
  page("science/technology", "g-acm", "Association for Computing Machinery", "https://www.acm.org", "ACM. The Association for Computing Machinery. Computing research, journals, and the Turing Award.", ["acm"]),
  page("science/technology", "g-ieee", "IEEE", "https://www.ieee.org", "IEEE. The Institute of Electrical and Electronics Engineers. Standards, journals, and the profession.", ["ieee"]),
  page("science/technology", "g-nae", "National Academy of Engineering", "https://www.nae.edu", "National Academy of Engineering. Engineering leadership, reports, and the NAE."),

  // Shopping
  page("shopping/general", "g-bn", "Barnes & Noble", "https://www.barnesandnoble.com", "Barnes & Noble. Books, music, and the bookstore chain, with a web shop for the commercial web.", ["barnes and noble"]),
  page("shopping/books", "g-bn-books", "BarnesandNoble.com", "https://www.barnesandnoble.com/b/books/_/N-1fZ29Z8q8", "BarnesandNoble.com. Buy books online. Bestsellers, textbooks, and the online bookstore."),
  page("shopping/auctions", "g-ebay-shop", "eBay Auctions", "https://www.ebay.com/sch/i.html", "eBay. Search auctions and Buy It Now listings. Collectibles, electronics, and everyday goods."),
  page("shopping/computers", "g-buy", "Buy.com", "https://www.rakuten.com", "Buy.com. Discount computers, electronics, books, and videos. A late-1990s web superstore, later Rakuten."),
  page("shopping/computers", "g-bestbuy", "Best Buy", "https://www.bestbuy.com", "Best Buy. Electronics, computers, and appliances from the retail chain."),
  page("shopping/general", "g-walmart", "Walmart", "https://www.walmart.com", "Walmart. The retail chain's web store, expanded around 2000 for online shopping."),
  page("shopping/general", "g-costco", "Costco", "https://www.costco.com", "Costco. Warehouse shopping, membership, and the online store."),
  page("shopping/general", "g-landsend", "Lands' End", "https://www.landsend.com", "Lands' End. Clothing and the catalog retailer that sold early and often on the web."),
  page("shopping/general", "g-llbean", "L.L.Bean", "https://www.llbean.com", "L.L.Bean. Outdoor clothing, boots, and the Maine catalog company."),
  page("shopping/travel", "g-expedia", "Expedia", "https://www.expedia.com", "Expedia. Flights, hotels, and vacation packages. Microsoft's travel site, launched in 1996."),
  page("shopping/travel", "g-travelocity", "Travelocity", "https://www.travelocity.com", "Travelocity. Book flights, hotels, and cars. The Sabre travel site with the gnome."),
  page("shopping/travel", "g-priceline", "Priceline", "https://www.priceline.com", "Priceline. Name your own price for flights and hotels. Launched in 1998."),
  page("shopping/books", "g-amazon-books", "Amazon.com Books", "https://www.amazon.com/books-used-books-textbooks/b?ie=UTF8&node=283155", "Amazon.com Books. Search millions of titles. The bookstore that opened on the web in 1995."),
  page("shopping/computers", "g-gateway", "Gateway", "https://www.gateway.com", "Gateway. PCs and the cow-spotted boxes. Order computers direct from the South Dakota company."),

  // Society
  page("society/government", "g-whitehouse", "The White House", "https://www.whitehouse.gov", "The White House. The President, the administration, and official statements.", ["white house"]),
  page("society/government", "g-senate", "U.S. Senate", "https://www.senate.gov", "United States Senate. Senators, legislation, and the upper chamber of Congress."),
  page("society/government", "g-house", "U.S. House of Representatives", "https://www.house.gov", "U.S. House of Representatives. Members, votes, and the people's chamber."),
  page("society/government", "g-scotus", "Supreme Court of the United States", "https://www.supremecourt.gov", "Supreme Court of the United States. Opinions, docket, and the Court.", ["scotus"]),
  page("society/government", "g-congress", "Congress.gov", "https://www.congress.gov", "Congress.gov. Legislation, members, and the work of the United States Congress.", ["thomas"]),
  page("society/government", "g-cspan", "C-SPAN", "https://www.c-span.org", "C-SPAN. Congress, hearings, and public affairs television.", ["cspan"]),
  page("society/government", "g-cornell-law", "Legal Information Institute", "https://www.law.cornell.edu", "LII. Cornell Legal Information Institute. Free U.S. law, codes, and Supreme Court opinions.", ["lii"]),
  page("society/government", "g-irs", "Internal Revenue Service", "https://www.irs.gov", "IRS. Tax forms, publications, and the Internal Revenue Service.", ["irs", "taxes"]),
  page("society/government", "g-usps", "United States Postal Service", "https://www.usps.com", "USPS. Stamps, tracking, and the United States Postal Service.", ["usps"]),
  page("society/history", "g-archives", "National Archives", "https://www.archives.gov", "National Archives. America's founding documents, records, and the holdings of the United States.", ["nara"]),
  page("society/history", "g-avalon", "Avalon Project", "https://avalon.law.yale.edu", "Avalon Project. Documents in law, history, and diplomacy, from Yale Law School."),
  page("society/history", "g-fordham", "Internet History Sourcebooks", "https://sourcebooks.fordham.edu", "Internet History Sourcebooks. Primary sources in ancient, medieval, and modern history, from Fordham."),
  page("society/history", "g-ushmm", "United States Holocaust Memorial Museum", "https://www.ushmm.org", "United States Holocaust Memorial Museum. History, remembrance, and the Holocaust encyclopedia."),
  page("society/issues", "g-aclu", "ACLU", "https://www.aclu.org", "ACLU. American Civil Liberties Union. Free speech, privacy, and civil rights.", ["aclu"]),
  page("society/issues", "g-redcross", "American Red Cross", "https://www.redcross.org", "American Red Cross. Disaster relief, blood donation, and humanitarian aid."),
  page("society/issues", "g-unesco", "UNESCO", "https://www.unesco.org", "UNESCO. Education, science, culture, and World Heritage.", ["unesco"]),
  page("society/issues", "g-epa", "U.S. Environmental Protection Agency", "https://www.epa.gov", "EPA. Environmental protection, air, water, and chemical safety.", ["epa"]),
  page("society/issues", "g-wwf", "World Wildlife Fund", "https://www.worldwildlife.org", "WWF. World Wildlife Fund. Conservation of species and habitats.", ["wwf"]),
  page("society/issues", "g-greenpeace", "Greenpeace", "https://www.greenpeace.org", "Greenpeace. Environmental campaigns and direct action, on the web since the mid-1990s."),
  page("society/issues", "g-amnesty", "Amnesty International", "https://www.amnesty.org", "Amnesty International. Human rights reporting and campaigns."),
  page("society/people", "g-biography", "Biography.com", "https://www.biography.com", "Biography. Lives of famous people, from A&E's Biography franchise."),
  page("society/people", "g-nobel", "Nobel Prize", "https://www.nobelprize.org", "NobelPrize.org. Laureates, prizes, and the Nobel Foundation."),
  page("society/religion", "g-vatican", "The Holy See", "https://www.vatican.va", "The Holy See. Vatican. Documents, news, and the Catholic Church online.", ["vatican"]),
  page("society/religion", "g-biblegateway", "Bible Gateway", "https://www.biblegateway.com", "Bible Gateway. Read and search the Bible in many translations. Online since 1995."),
  page("society/religion", "g-buddhanet", "BuddhaNet", "https://www.buddhanet.net", "BuddhaNet. Buddhist education, texts, and a worldwide directory of the tradition."),
  page("society/religion", "g-sacred-texts", "Sacred Texts", "https://www.sacred-texts.com", "Sacred Texts. A large archive of religious and mythological texts, edited by J.B. Hare."),
  page("society/religion", "g-beliefnet", "Beliefnet", "https://www.beliefnet.com", "Beliefnet. Multi-faith religion, spirituality, and inspiration. Launched in 1999."),
  page("society/genealogy", "g-familysearch", "FamilySearch", "https://www.familysearch.org", "FamilySearch. Family history, records, and trees from The Church of Jesus Christ of Latter-day Saints."),
  page("society/genealogy", "g-rootsweb", "RootsWeb", "https://www.rootsweb.com", "RootsWeb. Genealogical data, mailing lists, and user-contributed family history. Online since 1996."),
  page("society/people", "g-folklore", "D. L. Ashliman Folktexts", "https://sites.pitt.edu/~dash/folktexts.html", "Folktexts. Folklore and mythology texts collected by D. L. Ashliman at the University of Pittsburgh."),

  // Sports
  page("sports/baseball", "g-mlb", "Major League Baseball", "https://www.mlb.com", "MLB. Scores, stats, and news from Major League Baseball.", ["mlb", "baseball"]),
  page("sports/basketball", "g-nba", "NBA", "https://www.nba.com", "NBA. Scores, standings, and news from the National Basketball Association.", ["nba", "basketball"]),
  page("sports/football", "g-nfl", "NFL", "https://www.nfl.com", "NFL. Scores, stats, and news from the National Football League.", ["nfl", "football"]),
  page("sports/hockey", "g-nhl", "NHL", "https://www.nhl.com", "NHL. Scores, standings, and news from the National Hockey League.", ["nhl", "hockey"]),
  page("sports/soccer", "g-fifa", "FIFA", "https://www.fifa.com", "FIFA. World football. Tournaments, rankings, and the international game.", ["fifa", "soccer"]),
  page("sports/olympics", "g-olympics", "Olympics", "https://www.olympics.com", "Olympics. The Olympic Games. Athletes, sports, and results from the IOC.", ["olympics"]),
  page("sports/baseball", "g-espn", "ESPN", "https://www.espn.com", "ESPN. Sports scores, news, and highlights. The cable sports network on the web as ESPN SportsZone.", ["espn", "sportszone"]),
  page("sports/football", "g-si", "Sports Illustrated", "https://www.si.com", "Sports Illustrated. Sports news, photography, and the magazine, online as CNN/SI in the late 1990s.", ["cnnsi"]),
  page("sports/soccer", "g-fifa-worldcup", "FIFA World Cup", "https://www.fifa.com/tournaments/mens/worldcup", "FIFA World Cup. The tournament, history, and records of the world championship."),
  page("sports/olympics", "g-usoc", "Team USA", "https://www.teamusa.com", "Team USA. United States Olympic and Paralympic athletes and teams."),
  page("sports/basketball", "g-ncaa", "NCAA", "https://www.ncaa.com", "NCAA. College sports, championships, and March basketball."),
  page("sports/hockey", "g-hockey-hof", "Hockey Hall of Fame", "https://www.hhof.com", "Hockey Hall of Fame. Honoured members, exhibits, and the history of the game in Toronto."),
];

export type IndexedGoogleCategory = {
  node: CategoryNode;
  slugPath: string[];
  key: string;
  ancestors: IndexedGoogleCategory[];
  namePath: string[];
};

const googleIndex = new Map<string, IndexedGoogleCategory>();

function walkGoogle(nodes: CategoryNode[], ancestors: IndexedGoogleCategory[]): void {
  for (const node of nodes) {
    const slugPath = [...ancestors.map((item) => item.node.slug), node.slug];
    const item: IndexedGoogleCategory = {
      node,
      slugPath,
      key: slugPath.join("/"),
      ancestors,
      namePath: [...ancestors.map((item) => item.node.name), node.name],
    };
    if (googleIndex.has(item.key)) {
      throw new Error(`Duplicate Google Directory path ${item.key}`);
    }
    googleIndex.set(item.key, item);
    if (node.children) walkGoogle(node.children, [...ancestors, item]);
  }
}

walkGoogle(googleCategoryTree, []);

for (const entry of googleEntries) {
  const key = entry.path.join("/");
  const category = googleIndex.get(key);
  if (!category) throw new Error(`Google entry ${entry.id} has unknown path ${key}`);
}

const googleSeenIds = new Set<string>();
const googleSeenUrls = new Set<string>();
for (const entry of googleEntries) {
  if (googleSeenIds.has(entry.id)) throw new Error(`Duplicate Google entry id ${entry.id}`);
  if (googleSeenUrls.has(entry.url)) throw new Error(`Duplicate Google entry url ${entry.url}`);
  googleSeenIds.add(entry.id);
  googleSeenUrls.add(entry.url);
}

const googleByPath = new Map<string, GoogleEntry[]>();
const googleCounts = new Map<string, number>();

for (const entry of googleEntries) {
  const key = entry.path.join("/");
  const bucket = googleByPath.get(key) ?? [];
  bucket.push(entry);
  googleByPath.set(key, bucket);
  for (let i = 1; i <= entry.path.length; i += 1) {
    const prefix = entry.path.slice(0, i).join("/");
    googleCounts.set(prefix, (googleCounts.get(prefix) ?? 0) + 1);
  }
}

for (const bucket of googleByPath.values()) {
  bucket.sort((a, b) => a.title.localeCompare(b.title));
}

export const googleTopLevel: IndexedGoogleCategory[] = googleCategoryTree.map((node) => {
  const item = googleIndex.get(node.slug);
  if (!item) throw new Error(`Missing Google Directory heading ${node.slug}`);
  return item;
});

export function getGoogleCategory(key: string): IndexedGoogleCategory | undefined {
  return googleIndex.get(key.toLowerCase());
}

export function allGoogleCategories(): IndexedGoogleCategory[] {
  return [...googleIndex.values()];
}

export function googleChildCategories(category: IndexedGoogleCategory): IndexedGoogleCategory[] {
  return (category.node.children ?? []).map((child) => {
    const item = googleIndex.get(`${category.key}/${child.slug}`);
    if (!item) throw new Error(`Missing Google child ${category.key}/${child.slug}`);
    return item;
  });
}

export function googleEntriesHere(key: string): GoogleEntry[] {
  return googleByPath.get(key) ?? [];
}

export function googleSiteCount(key: string): number {
  return googleCounts.get(key) ?? 0;
}

export function googlePathLabel(path: string[]): string {
  const category = googleIndex.get(path.join("/"));
  if (!category) return path.join(" : ");
  return category.namePath.join(" : ");
}

export function googlePicksFor(topKey: string): IndexedGoogleCategory[] {
  const picks = googleHomePicks[topKey] ?? [];
  return picks
    .map((relative) => googleIndex.get(`${topKey}/${relative}`))
    .filter((item): item is IndexedGoogleCategory => item !== undefined);
}

export function googleEntryById(id: string): GoogleEntry | undefined {
  return googleEntries.find((entry) => entry.id === id);
}

export function similarGoogleEntries(entry: GoogleEntry, limit = 8): GoogleEntry[] {
  const key = entry.path.join("/");
  const same = googleEntries.filter((item) => item.id !== entry.id && item.path.join("/") === key);
  if (same.length >= Math.min(limit, 3)) return same.slice(0, limit);
  const top = entry.path[0];
  const nearby = googleEntries.filter(
    (item) => item.id !== entry.id && item.path[0] === top && item.path.join("/") !== key,
  );
  return [...same, ...nearby].slice(0, limit);
}
