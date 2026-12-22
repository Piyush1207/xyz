export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  /** Empty string = no public link; the row renders without a button. */
  link: string;
  organization: string;
  year: string;
}

/** Source: projects in data.js. Order = display order. */
export const PROJECTS: Project[] = [
  {
    "id": 1,
    "title": "Scaling SGLang on Oracle Kubernetes Engine with RDMA-Connected H100 GPUs",
    "description": "Discover how to scale SGLang on Oracle Kubernetes Engine using RDMA-connected H100 GPUs for ultra-fast, low-latency LLM inference.",
    "tech": [
      "OKE",
      "OCI",
      "H100",
      "RDMA",
      "SGLang",
      "LLM",
      "AI"
    ],
    "link": "https://www.youtube.com/watch?v=CfjoQWAMECQ",
    "organization": "Oracle Corporation",
    "year": "November 2025"
  },
  {
    "id": 2,
    "title": "Serving Llama-4-Scout-17B-16E-Instruct on Oracle Kubernetes Engine with NVIDIA NIM",
    "description": "Learn how NVIDIA NIM simplifies Llama-4-Scout-17B-16E-Instruct deployment on Oracle Kubernetes Engine with the power of NVIDIA Tensor Core H100 GPUs.",
    "tech": [
      "OKE",
      "OCI",
      "NIM",
      "Kubernetes",
      "LLM",
      "H100",
      "Llama4",
      "AI",
      "NVIDIA"
    ],
    "link": "https://www.youtube.com/watch?v=Stpw6lCyfFg",
    "organization": "Oracle Corporation",
    "year": "November 2025"
  },
  {
    "id": 3,
    "title": "Running vLLM on Oracle Kubernetes Engine with RDMA-Connected H100 GPUs",
    "description": "Learn how vLLM on Oracle Kubernetes Engine harnesses RDMA-connected H100 GPUs for efficient batching and high-performance LLM serving",
    "tech": [
      "vLLM",
      "SGLang",
      "NIM",
      "OKE",
      "OCI",
      "H100",
      "RDMA",
      "AI",
      "LLM",
      "Inference",
      "Kubernetes",
      "GPU"
    ],
    "link": "https://www.youtube.com/watch?v=Zg6hZwRB1XA",
    "organization": "Oracle Corporation",
    "year": "November 2025"
  },
  {
    "id": 4,
    "title": "Distributed LLM Training and Scalable AI Inference on NVIDIA GPUs",
    "description": "Scalable infrastructure for training large language models across multiple NVIDIA GPUs on Oracle Cloud Infrastructure. Implemented distributed training strategies with efficient memory management and gradient synchronization.",
    "tech": [
      "CUDA",
      "Python",
      "OCI",
      "Kubernetes",
      "PyTorch",
      "Distributed Training"
    ],
    "link": "https://youtu.be/rakx04ystns?si=njA_X8bRFjwc-PU9&t=1548",
    "organization": "Oracle Corporation",
    "year": "June 2025"
  },
  {
    "id": 5,
    "title": "Unlocking the Future – Leveraging NVIDIA GPUs on OCI for Digital Human Creation",
    "description": "Discover how to create real-time, AI-powered digital humans using NVIDIA Audio2Face on Oracle Cloud Infrastructure (OCI). This video showcases how OC’s scalable GPU power and NVIDI’s AI models deliver lifelike facial animation synchronized with speech—perfect for gaming, virtual assistants, and immersive AI experience.",
    "tech": [
      "PyTorch",
      "Computer Vision",
      "NLP",
      "HuggingFace",
      "Transformers"
    ],
    "link": "https://youtu.be/02XnJFrdxws?si=EWmQ_zdZZSDkoiLi",
    "organization": "Oracle Corporation",
    "year": "May 2025"
  },
  {
    "id": 6,
    "title": "Deploying LLaMA 3 8B Instruct on OKE with NVIDIA NIM and A10 GPUs",
    "description": "In this video, we walk through deploying the LLaMA 3 8B Instruct model on Oracle Kubernetes Engine (OKE) 🐳 using the NVIDIA Inference Microservice (NIM) Operator ⚙️, powered by A10 Tensor Core GPUs from NVIDIA 💻⚡ for optimized performance.",
    "tech": [
      "CUDA",
      "C++",
      "Neural Networks",
      "GPU Computing",
      "Optimization"
    ],
    "link": "https://youtu.be/Od6xlWQH0d4?si=SMDoMfCAELhuZwNI",
    "organization": "Oracle Corporation",
    "year": "April 2025"
  },
  {
    "id": 7,
    "title": "Integrating NIM on OKE for LLM Deployments on NVIDIA GPUs",
    "description": "This video shows how to integrate NVIDIA Inference Microservice (NIM) on Oracle Kubernetes Engine (OKE) for deploying Large Language Models (LLMs) on NVIDIA GPUs.",
    "tech": [
      "PyTorch",
      "OpenCV",
      "Medical Imaging",
      "Deep Learning",
      "CUDA"
    ],
    "link": "https://youtu.be/Dy6ak3JSNvM?si=ChuVYANz44YrMqvJ",
    "organization": "Oracle Corporation",
    "year": "April 2025"
  },
  {
    "id": 9,
    "title": "Accelerating LLaMA 3 Inference: NIM Operator on OKE with Tensor Core NVIDIA H100 GPUs",
    "description": "Learn how to optimize LLaMA 3 inference using the NIM Operator on Oracle Kubernetes Engine (OKE) with NVIDIA H100 Tensor Core GPUs.",
    "tech": [
      "Python",
      "TensorFlow",
      "IoT",
      "Real-time Analytics",
      "Edge Computing"
    ],
    "link": "https://youtu.be/UsXy_QZPEJo?si=4Xw-ZlyDF8J_-18T",
    "organization": "Oracle Corporation",
    "year": "March 2025"
  },
  {
    "id": 11,
    "title": "Supercharging AI: Meta Llama-3.3-70B Meets OKE Cluster Accelerated by 8xNVIDIA A10 Tensor Core GPUs",
    "description": "In this video, discover how to deploy Llama-3.3-70B-instruct on an Oracle Kubernetes Engine (OKE) cluster accelerated by 8xNVIDIA A10 Tensor Core GPUs.",
    "tech": [
      "Verilog",
      "FPGA",
      "Video Processing",
      "Hardware Design",
      "Embedded Systems"
    ],
    "link": "https://youtu.be/X5yumLz6IUk?si=IApc-DFDcLVWSkmI",
    "organization": "Oracle Corporation",
    "year": "January 2025"
  },
  {
    "id": 12,
    "title": "Unleashing LLaMA 3.1 70B on Oracle Kubernetes Engine with A100 GPUs",
    "description": "Discover how to deploy the powerful LLaMA 3.1 70B model on Oracle Kubernetes Engine (OKE) with A100 GPUs for scalable and efficient AI workloads.",
    "tech": [
      "Oracle Cloud",
      "AI",
      "NVIDIA GPUs"
    ],
    "link": "https://youtu.be/YHpElMO4UUI?si=4dXIV33YhwwSjzXX",
    "organization": "Oracle Corporation",
    "year": "December 2024"
  },
  {
    "id": 13,
    "title": "Deploying LLaMA and Gemma‑Instruct models on OCI Infrastructure with NVIDIA A10 GPUs",
    "description": "In this video, we walk through the process of deploying LLaMA3/3.1 (8B and 70B)-instruct and Gemma2 9B-instruct models on Oracle Cloud Infrastructure (OCI) using NVIDIA A10 GPUs.",
    "tech": [
      "Oracle Cloud",
      "AI",
      "Video Analytics"
    ],
    "link": "https://youtu.be/37Pi2-OAE28?si=HrzHSnI6dyyfn39h",
    "organization": "Oracle Corporation",
    "year": "October 2024"
  },
  {
    "id": 14,
    "title": "Video-Falcon: Multi-modal Generative Model",
    "description": "Developed Video-Falcon, a multi-modal (Image+Video+Sound) generative model inspired by Video-LLaMA.",
    "tech": [
      "LangChain",
      "Transformers",
      "Hugging Face",
      "Bitsandbytes"
    ],
    "link": "https://github.com/Crypto-TII",
    "organization": "Technology Innovation Institute (TII)",
    "year": "2023"
  },
  {
    "id": 15,
    "title": "Quantization of LLaMA and Falcon Models",
    "description": "Reduced LLaMA-7B model size from 14GB (FP16) to 3.5GB (4-bit), achieving 75% compression.",
    "tech": [
      "LLMs",
      "Quantization",
      "Falcon",
      "LLaMA"
    ],
    "link": "https://arxiv.org/abs/2302.06746",
    "organization": "Technology Innovation Institute (TII)",
    "year": "2023"
  },
  {
    "id": 16,
    "title": "Polynomial Time Cryptanalytic Extraction of Neural Network Models",
    "description": "Research project under the supervision of Adi Shamir focused on cryptanalytic extraction of neural networks.",
    "tech": [
      "Cryptography",
      "AI Security"
    ],
    "link": "https://eprint.iacr.org/2023/1526",
    "organization": "Technology Innovation Institute (TII)",
    "year": "2023"
  },
  {
    "id": 17,
    "title": "GPU4SNN: Accelerating Spiking Neural Network Simulations",
    "description": "Developed GPU4SNN to accelerate spike propagation for GPU-based Spiking Neural Networks.",
    "tech": [
      "CUDA",
      "Spiking Neural Networks",
      "GPU"
    ],
    "link": "https://github.com/Crypto-TII/GPU4SNN",
    "organization": "Technology Innovation Institute (TII)",
    "year": "2022"
  },
  {
    "id": 18,
    "title": "GPU4SNN_MedIA: GPU-based Spiking Neural Networks for Medical Image Analysis",
    "description": "Designed GPU-accelerated spiking neural networks tailored for medical image analysis.",
    "tech": [
      "CUDA",
      "Medical AI",
      "SNN"
    ],
    "link": "https://dl.acm.org/doi/abs/10.1007/978-3-031-30442-2_30",
    "organization": "Technology Innovation Institute (TII)",
    "year": "2022"
  },
  {
    "id": 19,
    "title": "MARVEL Project: Multimodal Extreme Scale Data Analytics",
    "description": "Worked on the EU Project MARVEL for smart cities, focusing on multimodal extreme scale data analytics.",
    "tech": [
      "Deep Learning",
      "Smart Cities",
      "Multimodal Data"
    ],
    "link": "https://marvel-project.eu/",
    "organization": "Aarhus University",
    "year": "2021"
  },
  {
    "id": 20,
    "title": "Efficient Deep Learning for Visual and Multimodal Data Analysis",
    "description": "Researched efficient architectures for visual and multimodal deep learning tasks.",
    "tech": [
      "Deep Learning",
      "Computer Vision",
      "Multimodal AI"
    ],
    "link": "",
    "organization": "Aarhus University",
    "year": "2021"
  },
  {
    "id": 21,
    "title": "GPU Acceleration for Liver Enhancement and Segmentation",
    "description": "Developed GPU-based methods for pre-operative and intra-operative liver image enhancement and segmentation under the HiPerNav project.",
    "tech": [
      "CUDA",
      "C++",
      "OpenCL",
      "GPU",
      "Medical Imaging"
    ],
    "link": "https://hipernav.eu/",
    "organization": "University of Córdoba",
    "year": "2020"
  },
  {
    "id": 22,
    "title": "GAN-based Pix2Pix for Multi-Organ Segmentation",
    "description": "Implemented Pix2Pix GAN for multi-organ segmentation using LITS and 3DIRACDb datasets (collaboration with NTNU).",
    "tech": [
      "GAN",
      "Pix2Pix",
      "Medical Imaging",
      "CUDA"
    ],
    "link": "",
    "organization": "University of Córdoba",
    "year": "2019"
  }
];

/** Shown on the home page. Change these ids to feature different projects. */
export const FEATURED_IDS = [1, 14, 17];

export const FEATURED: Project[] = FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
  (p): p is Project => Boolean(p),
);

const ORG_SHORT: Record<string, string> = {
  "Oracle Corporation": "Oracle",
  "Technology Innovation Institute (TII)": "TII",
};
export const orgShort = (org: string) => ORG_SHORT[org] ?? org;

export const ORGANIZATIONS = Array.from(new Set(PROJECTS.map((p) => p.organization)));

export function linkLabel(url: string) {
  if (/youtu\.?be/i.test(url)) return "Watch";
  if (/github\.com/i.test(url)) return "Code";
  return "View";
}