import {
  About,
  Activities,
  BackToTop,
  Blog,
  Footer,
  Gallery,
  Home,
  Music,
  Newsletter,
  Person,
  Publications,
  Search,
  Social,
  Work,
} from "@/types";
import { Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Esteban",
  lastName: "Payares",
  name: "Esteban Payares",
  role: "Quantum Algorithm Engineer",
  avatar: "/images/esteban-profile.jpg",
  email: "estebanpc@duck.com",
  location: "Europe/Paris",
  languages: ["Spanish (Native)", "English (C1)", "French (A2)"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates on quantum computing and machine learning research</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/PCesteban",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/esteban-pc",
    essential: true,
  },
  {
    name: "Google Scholar",
    icon: "scholar",
    link: "https://scholar.google.com/citations?user=ugNHJsAAAAAJ&hl=es",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "columns", // minimal | columns
  localTime: true,
  pages: { display: false, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/ket.jpg",
  label: "Home",
  title: `${person.name} – Quantum Learning Theory | Mathematical Physics`,
  description: `Portfolio of ${person.name}, ${person.role}`,
  headline: <>Quantum Learning Theory | Mathematical Physics</>,
  featured: {
    display: false,
    title: <>Featured</>,
    href: "/projects",
  },
  subline: (
    <>
      I'm Esteban, a Quantum Algorithm Engineer at{" "}
      <Text as="span" weight="strong" onBackground="neutral-strong">
        IQM
      </Text>{" "}
      working on quantum machine learning, currently focused on quantum kernel methods. See the About page for my broader research interests and
      background.
    </>
  ),
  ticker: [
    "Quantum machine learning",
    "Quantum kernel methods",
    "Quantum learning theory",
    "Mathematical physics",
    "Neuromorphic computing",
  ],
  contact: {
    title: "Get in touch",
    description: "Open to research collaborations and conversations around quantum computing.",
    links: ["Email", "LinkedIn", "GitHub", "Google Scholar"],
  },
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a quantum algorithm engineer working on quantum machine learning and its theoretical
        foundations, currently with a focus on quantum kernel methods. Most of my interest goes
        toward quantum learning theory, complexity and quantum advantage, and how these ideas meet
        quantum many-body physics and complex systems. Earlier on, I worked on applied quantum ML,
        including cybersecurity and NLP.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "IQM Quantum Computers",
        timeframe: "Feb 2025 – Present",
        role: "Junior Quantum Algorithm Engineer (Mar 2026) · QML Intern (Feb–Aug 2025)",
        achievements: [
          <>Researching quantum kernel methods and projected quantum kernels in practical applications.</>,
          <>Developing a quantum kernel method framework.</>,
        ],
        images: [],
      },
      {
        company: "CNRS, Laboratoire de Physique des Solides",
        timeframe: "May 2024 – Aug 2024",
        role: "Research Intern",
        achievements: [
          <>Conducted research on spiking neural networks in solid state and neuromorphic computing.</>,
        ],
        images: [],
      },
      {
        company: "Ormuco Inc.",
        timeframe: "Feb 2022 – Aug 2024",
        role: "DevOps Engineer",
        achievements: [
          <>Implemented CI/CD pipelines and infrastructure automation.</>,
          <>Managed cloud infrastructure and deployment processes.</>,
        ],
        images: [],
      },
      {
        company: "Universidad Tecnológica de Bolívar",
        timeframe: "Jan 2021 – Aug 2023",
        role: "Research Assistant",
        achievements: [
          <>Published research on quantum machine learning for cybersecurity applications.</>,
          <>Contributed to research on blockchain and microgrid power distribution.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Université Paris-Saclay (2023 – 2025)",
        description: <>Master of Science (MSc.) in Quantum & Distributed Computer Science</>,
      },
      {
        name: "Universidad Tecnológica de Bolívar (2016 – 2021)",
        description: <>Bachelor of Engineering (BE) in Electronic Engineering</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Quantum Computing",
        description: (
          <>Experienced with quantum algorithms, variational circuits, and quantum machine learning frameworks.</>
        ),
        tags: [
          { name: "Qiskit" },
          { name: "PennyLane" },
          { name: "Cirq" },
          { name: "Qrisp" },
          { name: "CUDA-Q" },
        ],
        images: [],
      },
      {
        title: "Machine Learning & AI",
        description: (
          <>Classical machine learning, differentiable computing, and baselines for QML research.</>
        ),
        tags: [
          { name: "Python" },
          { name: "NumPy" },
          { name: "PyTorch" },
          { name: "JAX" },
          { name: "Scikit-learn" },
        ],
        images: [],
      },
      {
        title: "DevOps & Cloud",
        description: <>Infrastructure automation, CI/CD, and cloud platform management.</>,
        tags: [
          { name: "Linux" },
          { name: "Docker" },
          { name: "Kubernetes" },
          { name: "OpenStack" },
          { name: "GitLab CI" },
        ],
        images: [],
      },
      {
        title: "Distributed & HPC",
        description: <>Parallel computing, cluster scheduling, and distributed workloads.</>,
        tags: [
          { name: "C/C++" },
          { name: "CUDA" },
          { name: "Slurm" },
          { name: "OpenMP" },
          { name: "OpenMPI" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: `Blog – ${person.name}`,
  description: `Thoughts on quantum computing, machine learning, and research`,
  mobileToc: {
    title: "On this page",
  },
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/projects",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Research and development projects by ${person.name}`,
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: true,
    deepLink: true,
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  images: [
    { src: "/images/gallery/photo-01.jpeg", alt: "Photo 1" },
    { src: "/images/gallery/photo-02.jpeg", alt: "Photo 2" },
    { src: "/images/gallery/photo-03.jpeg", alt: "Photo 3" },
    { src: "/images/gallery/photo-04.jpeg", alt: "Photo 4" },
    { src: "/images/gallery/photo-05.jpeg", alt: "Photo 5" },
    { src: "/images/gallery/photo-06.jpeg", alt: "Photo 6" },
    { src: "/images/gallery/photo-07.jpeg", alt: "Photo 7" },
    { src: "/images/gallery/photo-08.jpeg", alt: "Photo 8" },
    { src: "/images/gallery/photo-09.jpeg", alt: "Photo 9" },
    { src: "/images/gallery/photo-10.jpeg", alt: "Photo 10" },
  ],
};

const publications: Publications = {
  path: "/publications",
  label: "Publications",
  title: `Publications – ${person.name}`,
  description: `Academic publications by ${person.name}`,
  items: [
    {
      title: "Engineered Learning Problems on Noisy Quantum Processors",
      type: "preprint",
      venue: "arXiv preprint arXiv:2610.41848",
      year: "2026",
      doi: "https://arxiv.org/abs/2610.41848",
      code: "https://github.com/PCesteban/pqk-engineered-learning",
      authors: ["E. Payares", "N. Milazzo", "G. B. Slama", "T. Cope"],
    },
    {
      title:
        "Pareto-optimal quantum kernel selection for unsupervised anomaly detection on real malware beaconing data",
      type: "preprint",
      venue: "arXiv preprint arXiv:2610.09717",
      year: "2026",
      doi: "https://arxiv.org/abs/2610.09717",
      authors: [
        "B. Micah",
        "N. Milazzo",
        "M. Beji",
        "B. Aizpurua",
        "L. Espinosa-Portalés",
        "E. Payares",
        "G. B. Slama",
        "L. Andrea",
        "M. Kurek",
        "T. Cope",
        "O. Salomon",
      ],
    },
    {
      title: "Team QTB on Feature Selection Via Quantum Annealing and Hybrid Models",
      type: "conference",
      venue:
        "Working Notes of the Conference and Labs of the Evaluation Forum (CLEF 2024), Grenoble, France",
      year: "2024",
      doi: "https://ceur-ws.org/Vol-3740/paper-304.pdf",
      authors: ["E. Payares", "E. Puertas", "J. C. Martinez-Santos"],
    },
    {
      title:
        "Advancements in quantum machine learning for intrusion detection: A comprehensive overview",
      type: "book-chapter",
      venue: "Advances in Digital Crime, Forensics, and Cyber Terrorism, IGI Global",
      year: "2023",
      doi: "https://doi.org/10.4018/978-1-6684-8422-7.ch009",
      authors: ["E. Payares", "J. C. Martinez-Santos"],
    },
    {
      title:
        "The enhancement of quantum machine learning models via quantum Fourier transform in near-term applications",
      type: "conference",
      venue: "AIP Conference Proceedings",
      year: "2023",
      doi: "https://doi.org/10.1063/5.0163355",
      authors: ["E. Payares", "J. C. Martínez-Santos"],
    },
    {
      title: "Quantum n-gram language models for tweet classification",
      type: "conference",
      venue: "2023 IEEE 5th International Conference on Cognitive Machine Intelligence (CogMI)",
      year: "2023",
      doi: "https://doi.org/10.1109/CogMI58952.2023.00019",
      authors: ["E. Payares", "E. Puertas", "J. C. Martinez-Santos"],
    },
    {
      title:
        "Quantum machine learning for intrusion detection of distributed denial of service attacks: A comparative overview",
      type: "conference",
      venue: "Quantum Computing, Communication, and Simulation, SPIE",
      year: "2021",
      doi: "https://doi.org/10.1117/12.2593297",
      code: "https://github.com/PCesteban/QMLforDDoS",
      authors: ["E. Payares", "J. C. Martinez-Santos"],
    },
    {
      title:
        "Parallel quantum computation approach for quantum deep learning and classical-quantum models",
      type: "conference",
      venue: "IOP Conference Series: Journal of Physics",
      year: "2021",
      doi: "https://doi.org/10.1088/1742-6596/2090/1/012171",
      authors: ["E. Payares", "J. Martinez-Santos"],
    },
  ],
};

const music: Music = {
  path: "/music",
  label: "Music",
  title: `Music – ${person.name}`,
  description: `Music projects by ${person.name}`,
};

const activities: Activities = {
  path: "/activities",
  label: "Activities",
  title: `Activities – ${person.name}`,
  description: `Competitions, certifications, and community involvement by ${person.name}`,
  openSource: {
    display: true,
    title: "Open Source Contributions",
    items: [
      {
        title: "Create a PyTorch simulator (Pull request #1360)",
        description:
          "Creation of a quantum simulator to allow all quantum operations and measurements to be performed within the PyTorch workflow.",
        year: "2021",
        link: "https://github.com/PennyLaneAI/pennylane/pull/1360",
      },
    ],
  },
  competitions: {
    display: true,
    title: "Quantum Programming Competitions",
    items: [
      { name: "iQuHACK", organizer: "Massachusetts Institute of Technology", year: "2023" },
      { name: "PennyLane Code Camp", organizer: "Xanadu Quantum Technologies", year: "2022" },
      { name: "HAQS", organizer: "qBraid", year: "2022" },
      { name: "iQuHACK", organizer: "Massachusetts Institute of Technology", year: "2022" },
      { name: "QC Hack", organizer: "Quantum Coalition", year: "2021" },
      { name: "UnitaryHack", organizer: "Unitary Fund", year: "2021" },
      { name: "Qhack", organizer: "Xanadu Quantum Technologies", year: "2021" },
    ],
  },
  certifications: {
    display: true,
    title: "Certifications",
    items: [
      {
        name: "Quantum Excellence at Qiskit Global Summer School on Quantum Machine Learning",
        issuer: "IBM",
        year: "2021",
      },
      { name: "Introduction to Quantum Computing", issuer: "The Coding School", year: "2021" },
      {
        name: "Applied Data Science with Python (Specialization)",
        issuer: "Coursera",
        year: "2020",
      },
      {
        name: "Open Source Software Development, Linux and Git (Specialization)",
        issuer: "Coursera",
        year: "2020",
      },
    ],
  },
  extracurriculars: {
    display: false,
    title: "",
    items: [],
  },
};

export {
  person,
  social,
  newsletter,
  backToTop,
  search,
  footer,
  home,
  about,
  blog,
  work,
  gallery,
  publications,
  music,
  activities,
};
