export type PubKind = "journal" | "conference" | "poster" | "talk";

export interface Publication {
  id: string;
  kind: PubKind;
  title: string;
  authors?: string;
  /** Journal / conference / event name (for talks: the host institution). */
  venue?: string;
  location?: string;
  /** Year for journals, date string for everything else. */
  when: string;
  link?: string;
  doi?: string;
  impactFactor?: string;
  quartile?: string;
}

/** Source: journals, conferences, posters, techTalks in data.js. Order = display order. */
export const PUBLICATIONS: Publication[] = [
  {
    "id": "journal-1",
    "kind": "journal",
    "title": "Workload-Balanced Pruning for Sparse Spiking Neural Networks",
    "authors": "RYin, YKim, YLi, A Moitra, Nitin Satpute, A Hambitzer, P Panda",
    "venue": "arXiv preprint arXiv:2302.06746",
    "when": "2023",
    "link": "https://arxiv.org/abs/2302.06746"
  },
  {
    "id": "journal-2",
    "kind": "journal",
    "title": "GPU4SNN: Accelerating Spike Propagation for GPU-based SNN Simulations",
    "authors": "Nitin Satpute, A. Hambitzer, S. Aljaberi, Najwa Aaraj",
    "venue": "Springer Nature and International Conference on Parallel Processing and Applied Mathematics",
    "when": "2022"
  },
  {
    "id": "journal-3",
    "kind": "journal",
    "title": "Cross Modality Guided Liver CT Enhancement for Improved Tumor Segmentation",
    "authors": "R. Naseem, Z. A. Khan, Nitin Satpute, A. Beghdadi, O. J. Elle, J. Gomez-Luna, F. A. Cheikh",
    "venue": "IEEE Access, vol. 9, pp. 118154-118167",
    "when": "2021",
    "link": "https://doi.org/10.1109/ACCESS.2021.3107473",
    "doi": "10.1109/ACCESS.2021.3107473",
    "impactFactor": "3.367",
    "quartile": "Q1"
  },
  {
    "id": "journal-4",
    "kind": "journal",
    "title": "Brain Tumor Detection Using Machine Learning and Deep Learning: A Review",
    "authors": "Lotlikar VS, Nitin Satpute, Gupta A",
    "venue": "Current Medical Imaging",
    "when": "2021",
    "link": "https://doi.org/10.2174/1573405617666210923144739",
    "doi": "10.2174/1573405617666210923144739"
  },
  {
    "id": "journal-5",
    "kind": "journal",
    "title": "Review on Diabetic Retinopathy with Deep Learning Methods",
    "authors": "S. Shekar, A. Gupta, Nitin Satpute",
    "venue": "Journal of Medical Imaging",
    "when": "2021",
    "link": "https://caps.luminad.com:8443/stockage/stock/SPIE/LDL-SPIE-JMI-21117VR/JMI-21117VR_online.pdf"
  },
  {
    "id": "journal-6",
    "kind": "journal",
    "title": "GPU Acceleration of Liver Enhancement for Tumor Segmentation",
    "authors": "Nitin Satpute, R. Naseem, E. Pelanis, J. Gomez-Luna, F. A. Cheikh, O. J. Elle, J. Olivares",
    "venue": "Computer Methods and Programs in Biomedicine, 184, 105285",
    "when": "2020",
    "link": "https://doi.org/10.1016/j.cmpb.2019.105285",
    "doi": "10.1016/j.cmpb.2019.105285",
    "impactFactor": "3.632",
    "quartile": "Q1"
  },
  {
    "id": "journal-7",
    "kind": "journal",
    "title": "Accelerating Chan-Vese Model with Cross-Modality Guided Contrast Enhancement for Liver Segmentation",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "Computers in Biology and Medicine, 124, 103930",
    "when": "2020",
    "link": "https://doi.org/10.1016/j.compbiomed.2020.103930",
    "doi": "10.1016/j.compbiomed.2020.103930",
    "impactFactor": "3.434",
    "quartile": "Q1"
  },
  {
    "id": "journal-8",
    "kind": "journal",
    "title": "Fast Parallel Vessel Segmentation",
    "authors": "Nitin Satpute, R. Naseem, R. Palomar, O. Zachariadis, J. Gomez-Luna, F. A. Cheikh, J. Olivares",
    "venue": "Computer Methods and Programs in Biomedicine, 192, 105430",
    "when": "2020",
    "link": "https://doi.org/10.1016/j.cmpb.2020.105430",
    "doi": "10.1016/j.cmpb.2020.105430",
    "impactFactor": "3.632",
    "quartile": "Q1"
  },
  {
    "id": "journal-9",
    "kind": "journal",
    "title": "Accelerating B-spline Interpolation on GPUs: Application to Medical Image Registration",
    "authors": "O. Zachariadis, A. Teatini, Nitin Satpute, J. Gomez-Luna, Onur Mutlu, O. J. Elle, J. Olivares",
    "venue": "Computer Methods and Programs in Biomedicine, 193, 105431",
    "when": "2020",
    "link": "https://doi.org/10.1016/j.cmpb.2020.105431",
    "doi": "10.1016/j.cmpb.2020.105431",
    "impactFactor": "3.632",
    "quartile": "Q1"
  },
  {
    "id": "journal-10",
    "kind": "journal",
    "title": "Accelerating Sparse Matrix-Matrix Multiplication with GPU Tensor Cores",
    "authors": "O. Zachariadis, Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "Computers and Electrical Engineering, Volume 88, 106848",
    "when": "2020",
    "link": "https://doi.org/10.1016/j.compeleceng.2020.106848",
    "doi": "10.1016/j.compeleceng.2020.106848",
    "impactFactor": "2.663",
    "quartile": "Q2"
  },
  {
    "id": "journal-11",
    "kind": "journal",
    "title": "Fast Parallel Cropping for Liver Segmentation and Volume Assessment",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "when": "2020"
  },
  {
    "id": "journal-12",
    "kind": "journal",
    "title": "Segmentation and Classification of MRI Brain Images using Texture Features",
    "authors": "A. Shriram, N. Dhabekar, M. Hussain, P. Jumle, Nitin Satpute",
    "venue": "International Journal of Machine Intelligence and Applications",
    "when": "2011"
  },
  {
    "id": "conference-1",
    "kind": "conference",
    "title": "Polynomial Time Cryptanalytic Extraction of Neural Network Models",
    "authors": "Isaac A. Canales-Martínez, Jorge Chávez-Saab, Anna Hambitzer, Francisco Rodríguez-Henríquez, Nitin Satpute, Adi Shamir",
    "venue": "Eurocrypt",
    "location": "Switzerland",
    "when": "May 26-30, 2024"
  },
  {
    "id": "conference-2",
    "kind": "conference",
    "title": "ACE-HoT: Accelerating an Extreme Amount of Symmetric Cipher Evaluations for High-Order Avalanche Tests",
    "authors": "Emanuele Bellini, Nitin Satpute, Juan Grados, Mohamed Rachidi, Joan Daemen, Solane El Hirch",
    "venue": "LATINCRYPT",
    "location": "Quito, Ecuador",
    "when": "Oct 4-6, 2023"
  },
  {
    "id": "conference-3",
    "kind": "conference",
    "title": "Hardware Implementation of High-performance Classifiers for Edge Gateway of Smart Automobile",
    "authors": "N.B. Gaikwad, S.K. Khare, Nitin Satpute, Avinash G. Keskar",
    "venue": "1st International Conference on the Paradigm Shifts in Communication, Embedded Systems, Machine Learning and Signal Processing (PCEMS)",
    "when": "2022"
  },
  {
    "id": "conference-4",
    "kind": "conference",
    "title": "Optimum Vessel Segmentation",
    "authors": "J. Olivares, O. Zachariadis, Nitin Satpute, J. Gómez-Luna",
    "venue": "17th Iberian Conference on Information Systems and Technologies (CISTI)",
    "when": "2022"
  },
  {
    "id": "conference-5",
    "kind": "conference",
    "title": "Fast Parallel Cropping for Liver Segmentation",
    "authors": "Nitin Satpute, O. Zachariadis, J. Gómez-Luna, J. Olivares",
    "venue": "33rd Annual SMIT Conference",
    "location": "Oslo, Norway",
    "when": "Jan 2022"
  },
  {
    "id": "conference-6",
    "kind": "conference",
    "title": "How High Performance Computing will Revolutionize Next Generation Surgery",
    "authors": "J. Olivares, Nitin Satpute, O. Zachariadis, J. Gómez-Luna",
    "venue": "33rd Annual SMIT Conference",
    "location": "Oslo, Norway",
    "when": "Jan 2022"
  },
  {
    "id": "conference-7",
    "kind": "conference",
    "title": "A Flexible Scalable Hardware Architecture for Radial Basis Function Neural Networks",
    "authors": "M. Mohammadi, Nitin Satpute, R. Ronge, J. Chandiramani, S.K. Nandy, A. Raihan, T. Verma, R. Narayan, S. Bhattacharya",
    "venue": "International Conference on VLSI Design and Embedded Systems",
    "when": "2015",
    "link": "https://doi.org/10.1109/VLSID.2015.91"
  },
  {
    "id": "conference-8",
    "kind": "conference",
    "title": "Tabu Search Based Implementation of Object Tracking using Joint Colour Texture Histogram",
    "authors": "B. Kumar Koora, Nitin Satpute, A. Adiga",
    "venue": "International Conference on Industrial and Information Systems",
    "location": "IIT Chennai, India",
    "when": "Aug 6, 2012",
    "link": "https://doi.org/10.1109/ICIINFS.2012.6304829"
  },
  {
    "id": "conference-9",
    "kind": "conference",
    "title": "GPU based Liver Image Segmentation",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "VII Congreso Científico de Investigadores en Formación de la Universidad de Córdoba",
    "location": "Córdoba, Spain",
    "when": "Feb 2019"
  },
  {
    "id": "conference-10",
    "kind": "conference",
    "title": "Evaluation of GPU Region Growing Methods on NVIDIA GPUs",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "III Jornadas Andaluzas de Informática (JAI)",
    "location": "Malaga, Spain",
    "when": "2017"
  },
  {
    "id": "conference-11",
    "kind": "conference",
    "title": "Comparing and Evaluating GPU Platforms with a Single Point",
    "authors": "Nitin Satpute, R. Giorgi",
    "venue": "Eleventh International Summer School on Advanced Computer Architecture and Compilation for High-Performance and Embedded Systems (ACACES)",
    "location": "Italy",
    "when": "2015"
  },
  {
    "id": "poster-1",
    "kind": "poster",
    "title": "Fast Parallel Liver Segmentation",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "7th Annual Meeting of the European Computer Assisted Liver Surgery Society (ECALSS)",
    "location": "Bern, Switzerland",
    "when": "Oct 2019",
    "link": "https://www.ecalss.org"
  },
  {
    "id": "poster-2",
    "kind": "poster",
    "title": "GPU-based Liver Image Segmentation",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "VII Congreso Científico de Investigadores en Formación de la Universidad de Córdoba",
    "location": "Córdoba, Spain",
    "when": "Feb 2019"
  },
  {
    "id": "poster-3",
    "kind": "poster",
    "title": "Fast Parallel Seeded Region Growing for Liver Segmentation",
    "authors": "Nitin Satpute, J. Gomez-Luna, J. Olivares",
    "venue": "HiPerNav Training Event",
    "location": "University of Córdoba, Spain",
    "when": "Sep 2018"
  },
  {
    "id": "poster-4",
    "kind": "poster",
    "title": "Matrix Multiplication Performance Characterization on GPUs with a Single Point",
    "authors": "Nitin Satpute",
    "venue": "Programming and Tuning Massively Parallel Systems (PUMPS 2015)",
    "location": "Barcelona Supercomputing Center (BSC), Spain",
    "when": "2015"
  },
  {
    "id": "poster-5",
    "kind": "poster",
    "title": "Comparing and Evaluating GPU Platforms with a Single Point",
    "authors": "Nitin Satpute, R. Giorgi",
    "venue": "Eleventh International Summer School on Advanced Computer Architecture and Compilation for High-Performance and Embedded Systems (ACACES 2015)",
    "location": "Italy",
    "when": "2015"
  },
  {
    "id": "talk-1",
    "kind": "talk",
    "title": "Delivered a talk on “Deep Learning for IoT” as an expert for the Faculty Development Program on “System Engineering with Applications of Internet of Things” sponsored by AICTE Training and Learning (ATAL)",
    "venue": "COEP Pune, India",
    "when": "4th-8th January 2020 (07 Jan 2021)"
  },
  {
    "id": "talk-2",
    "kind": "talk",
    "title": "Delivered expert lecture on ”Accelerating Cancer Diagnosis and Treatment using AI and HPC” as a resource person during the 5-day FDP on Internet of Things: Hardware, Software and Applications, sponsored by AICTE-ATAL",
    "venue": "IIIT Kottayam, India",
    "when": "10th Dec 2020"
  },
  {
    "id": "talk-3",
    "kind": "talk",
    "title": "Delivered a talk on “U-Net and YOLO for Liver Cancer Diagnosis” at The Faculty Development Program (FDP)",
    "venue": "COEP Pune and MTU Imphal, India",
    "when": "17 Jul 2020"
  },
  {
    "id": "talk-4",
    "kind": "talk",
    "title": "Delivered a talk on Technology and Opportunities",
    "venue": "Sir MVIT College, Bangalore, India",
    "when": "Mar 2016"
  }
];

/** Shown on the home page. Change these ids to feature different papers. */
export const FEATURED_IDS = ["journal-2", "journal-3", "journal-6", "journal-7"];

export const FEATURED: Publication[] = FEATURED_IDS.map((id) => PUBLICATIONS.find((p) => p.id === id)).filter(
  (p): p is Publication => Boolean(p),
);

export const KINDS: { kind: PubKind; label: string; singular: string }[] = [
  { kind: "journal", label: "Journals", singular: "Journal" },
  { kind: "conference", label: "Conferences", singular: "Conference" },
  { kind: "poster", label: "Posters", singular: "Poster" },
  { kind: "talk", label: "Talks", singular: "Talk" },
];

export const countOf = (kind: PubKind) => PUBLICATIONS.filter((p) => p.kind === kind).length;
export const singularOf = (kind: PubKind) => KINDS.find((k) => k.kind === kind)?.singular ?? "";

/** The name highlighted inside author lists. */
export const ME = "Nitin Satpute";

export function linkLabel(url: string) {
  if (/arxiv\.org/i.test(url)) return "arXiv";
  if (/doi\.org/i.test(url)) return "DOI";
  if (/\.pdf($|\?)/i.test(url)) return "PDF";
  return "Open";
}