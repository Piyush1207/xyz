export interface ExperienceEntry {
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  technologies: string[];
}

/** Most recent first. Source: experiences in data.js. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    "company": "Oracle Corporation",
    "position": "Lead Principal Software Developer",
    "duration": "Oct 2026 - Present",
    "location": "Dubai, UAE",
    "description": "Specializes in enterprise AI infrastructure, technical strategy, and customer enablement, leveraging OCI and NVIDIA GPUs to scale AI/ML workloads, optimize LLM training and inference, and deliver efficient, production-ready cloud solutions that drive business outcomes.",
    "technologies": [
      "Infrastructure as Code (IaC)",
      "Terraform",
      "Docker",
      "Slurm",
      "Kubernetes",
      "NIM",
      "NeMo",
      "Ray for Cluster",
      "vLLM",
      "OKE (Oracle Kubernetes Engine)"
    ]
  },
  {
    "company": "Oracle Corporation",
    "position": "Principal Cloud Architect – HPC/GPU & AI Platform Solutions",
    "duration": "Sep 2025 - Oct 2026",
    "location": "Dubai, UAE",
    "description": "Architect and deliver large-scale GPU/HPC and AI solutions on Oracle Cloud Infrastructure, driving innovation from proof of concept to production.",
    "technologies": [
      "Infrastructure as Code (IaC)",
      "Terraform",
      "Docker",
      "Slurm",
      "Kubernetes",
      "NIM",
      "NeMo",
      "Ray for Cluster",
      "vLLM",
      "OKE (Oracle Kubernetes Engine)"
    ]
  },
  {
    "company": "Oracle Corporation",
    "position": "AI/GPU Infra Specialist(OCI GPU Black Belt)",
    "duration": "May 2024 - Sep 2025",
    "location": "Dubai, UAE",
    "description": "Distributed Training & Scalable Deployment of LLMs using NVIDIA GPUs on Oracle Kubernetes Engine.",
    "technologies": [
      "AI",
      "NVIDIA GPUs",
      "Terraform",
      "Vllm",
      "Grafana",
      "Python",
      "Slurm",
      "Ray"
    ]
  },
  {
    "company": "Technology Innovation Institute",
    "position": "Senior ML Engineer",
    "duration": "Apr 2021 - Apr 2024",
    "location": "Abu Dhabi, UAE",
    "description": "Worked on Multi-modal Generative Models, LLMs, and GPU Acceleration.",
    "technologies": [
      "AI",
      "GPU",
      "Distributed Training",
      "Inference",
      "Deep Learning",
      "Spiking Neural Networks"
    ]
  },
  {
    "company": "Aarhus University",
    "position": "Researcher in Machine Learning and Computational Intelligence",
    "duration": "Oct 2020 - Mar 2021",
    "location": "Aarhus, Denmark",
    "description": "Research on multimodal data analytics for smart cities environments.",
    "technologies": [
      "AI",
      "GPU",
      "Distributed Training",
      "Inference"
    ]
  },
  {
    "company": "University of Córdoba",
    "position": "Marie Curie Researcher in GPU Performance Optimization",
    "duration": "Jun 2017 - Aug 2020",
    "location": "Córdoba, Spain",
    "description": "Thesis: GPU Acceleration for Liver Enhancement and Segmentation.",
    "technologies": [
      "Linux",
      "C++",
      "CUDA",
      "OpenCL",
      "Python",
      "NVIDIA GPUs"
    ]
  }
];

export const isCurrent = (e: ExperienceEntry) => /present/i.test(e.duration);