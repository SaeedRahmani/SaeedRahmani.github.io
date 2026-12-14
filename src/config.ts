export const siteConfig = {
  name: "Saeed Rahmani",
  title: "PhD Candidate | AI & Autonomous Driving",
  // Find your ID at semanticscholar.org — search your name, click your profile, copy the number from the URL
  semanticScholarId: "2325726503",
  description: "Portfolio website of Saeed Rahmani - PhD candidate specializing in Foundation Models, Reinforcement Learning, and Autonomous Systems",
  accentColor: "#1d4ed8",
  social: {
    email: "saeed.rahmani@cs.ox.ac.uk",
    linkedin: "https://www.linkedin.com/in/saeedrahmani/",
    twitter: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    github: "https://github.com/SaeedRahmani",
  },
  aboutMe:
    "I am a PhD candidate, expected to graduate in 2026, with experience and interest in artificial intelligence for robotics and autonomous vehicles. My research focuses on developing AI systems for <strong>autonomous vehicles</strong> in mixed-autonomy traffic and <strong>safety and efficiency verification</strong> of automated vehicles in <strong>simulation</strong>. I have hands-on experience with <strong>multi-agent reinforcement learning</strong>, <strong>foundation models</strong>, and <strong>world models</strong> for learning and verification, especially in complex and uncertain environments.",
  skills: [
    "Python (PyTorch, TensorFlow, JAX)",
    "C++",
    "Julia",
    "Gym",
    "Waymax",
    "GPUDrive",
  ],
  experience: [
    {
      company: "Oxford University, UK",
      title: "Multi-agent Learning, Exchange PhD",
      dateRange: "Aug. 2025 - present",
      logo: "/logos/oxford.png",
      images: ["/images/oxford-1.jpg", "/images/oxford-2.jpg"],
      bullets: [
        "Co-developed PlanNudge, a lightweight RL nudge policy that corrects a frozen diffusion-based driving planner, matching or exceeding the previous state-of-the-art RL finetuning method on all six nuPlan benchmarks with ~6x fewer environment steps (submitted to CVPR 2027)",
        "Co-developed a Self-play MARL framework for improving the performance of agents transferred from one environment to another, achieving 80-120% success rate improvement (NeurIPS 2026)",
        "Co-developed DiscoGen, a procedural generator of algorithm discovery tasks across ML domains including RL, vision, language modeling, and trajectory prediction (ICML 2026)",
        "Implemented behavior cloning (BC) policies in complex and uncertain environments with more than 60 agents in each scenario",
      ],
    },
    {
      company: "Toyota Motors Europe, Belgium",
      title: "VLMs and Transformers, Research Intern",
      dateRange: "Oct. 2025 – Jan. 2026",
      logo: "/logos/toyota.png",
      images: ["/images/toyota-1.jpg", "/images/toyota-2.jpg"],
      bullets: [
        "Training transformer-based vision models for predicting abnormal scenarios from dashcam videos",
        "Conducting a comparative analysis of rule-based vs. AI-based anomaly detection methods in autonomous systems",
      ],
    },
    {
      company: "EU Horizon Project Hi-Drive, TU Delft, Netherlands",
      title: "Simulation-based Validation and Evalulation of AVs, Research Engineer",
      dateRange: "Jan. 2022 – Nov. 2025",
      logo: "/logos/hi-drive.png",
      images: [],
      bullets: [
        "Contributed to the development of Hi-Drive automated driving function (ADF), a simulation model for longitudinal and lateral control of sim agents in both motorways and urban areas",
        "Led the working group on simulation parameterization for virtual verification of AVs; calibrated 30+ parameters",
        "Developed methods to extract edge cases and safety-critical scenarios from Hi-Drive, Waymo, and Lyft datasets",
        "Collaborated with a team of 50+ people from 30+ car manufacturers and institutions in Europe; 7 deliverables",
      ],
    },
    // {
    //   company: "BMW Group, Germany",
    //   title: "Simulation Agent Modeler, Visiting Research Engineer",
    //   dateRange: "Aug. 2024",
    //   logo: "/logos/bmw.png",
    //   images: ["/images/bmw-1.jpg", "/images/bmw-2.jpg"],
    //   bullets: [
    //     "Debugged a simulation agent model and an autonomous control algorithm for safety-critical scenarios",
    //     "Designed and implemented 14 challenging scenarios for safety validation of autonomous vehicles",
    //   ],
    // },
    {
      company: "Delft University of Technology, Netherlands",
      title: "Decision-making and Planning for AVs in Mixed-Autonomy Traffic, PhD Candidate",
      dateRange: "Jan. 2022 – present",
      logo: "/logos/tudelft.png",
      images: ["/images/tudelft-1.jpg", "/images/tudelft-2.jpg"],
      bullets: [
        "Developed an award-winning real-time MPC-based simulation framework for autonomous vehicles (IEEE ITSC 2023 Award Winner)",
        "Leveraged Foundation Models (VLMs) for critical trajectory failure detection with 90%+ accuracy on zero-shot learning",
        "Developed a hybrid MPC-RL framework for motion planning with 50% higher efficiency",
        "Co-designed simAgent algorithms for the EU Horizon 2020 flagship Project Hi-Drive",
      ],
    },
  ],
  projects: [
    {
      name: "NOMAD: Driving in New Cities Without Demos",
      description:
        "RL and imitation learning framework for training autonomous driving agents that generalize to new cities without human demonstrations.",
      link: "https://github.com/nomaddrive/NOMAD",
      skills: ["Python", "PyTorch", "MARL", "GPUDrive"],
      emoji: "🧭",
      image: "",
    },
    {
      name: "DiscoGen: Algorithm Discovery Benchmark",
      description:
        "Procedural generator of algorithm discovery tasks across ML domains including RL, vision, language modeling, and trajectory prediction.",
      link: "https://github.com/AlexGoldie/discogen",
      skills: ["Python", "JAX", "ML Benchmarks"],
      emoji: "🧬",
      image: "",
    },
    {
      name: "Heterogeneous Multi-Agent Driving",
      description:
        "VAE-based heterogeneous agent modeling in PufferDrive for realistic multi-agent driving simulation with diverse behavior styles.",
      link: "https://github.com/SaeedRahmani/PufferDrive_hetero/tree/saeed/hetero_vae",
      skills: ["Python", "CUDA", "MARL", "VAE"],
      emoji: "🎭",
      image: "",
    },
    {
      name: "MPC*RL: Hybrid Planning for AVs",
      description:
        "Integrating Model Predictive Control with Deep RL for safe and efficient autonomous vehicle control at unsignalized intersections.",
      link: "https://github.com/SaeedRahmani/DRL_MPC_for_AVs",
      skills: ["Python", "MPC", "Deep RL"],
      emoji: "🧠",
      image: "",
    },
    {
      name: "Simulation Framework for Mixed-Autonomy Traffic",
      description:
        "Real-time simulation framework for evaluating autonomous vehicles in mixed traffic scenarios with human-driven vehicles.",
      link: "https://github.com/SaeedRahmani/AV-Simulation-at-Intersections",
      skills: ["Python", "C++", "Reinforcement Learning", "MPC"],
      emoji: "🚦",
      image: "",
    },
    {
      name: "Human-AV Interaction at Intersections",
      description:
        "Data-driven analysis of autonomous and human-driven vehicle interactions at unsignalized intersections using Waymo and Lyft datasets.",
      link: "https://github.com/SaeedRahmani/Unsignalized_AV_HV",
      skills: ["Python", "Data Analysis", "Waymo"],
      emoji: "🤝",
      image: "",
    },
    {
      name: "Interactive MPC Learning Tool",
      description:
        "Educational GUI application for exploring Model Predictive Control with interactive trajectory design and real-time parameter tuning.",
      link: "https://github.com/SaeedRahmani/mpc__iv_course",
      skills: ["Python", "MPC", "Education"],
      emoji: "🎓",
      image: "",
    },
    {
      name: "Imitation Learning for AVs Inside World Models",
      description:
        "RNN-based World Model for training autonomous vehicles through imitation learning in complex driving scenarios.",
      link: "https://github.com/SaeedRahmani/Dream_Imitation_AVs",
      skills: ["Python", "PyTorch", "World Models"],
      emoji: "🌍",
      image: "",
    },
    {
      name: "Edge Case Detection for Autonomous Driving",
      description:
        "Foundation model-based system for detecting critical edge cases in autonomous driving systems (Hi-Drive Project).",
      link: "https://github.com/SaeedRahmani/edge_case_detection",
      skills: ["VLMs", "Deep Learning", "Python"],
      emoji: "🔍",
      image: "",
    },
  ],
  news: [
    {
      date: "Dec. 11, 2026",
      html: `<strong>NOMAD</strong> was presented at <a href="https://neurips.cc/virtual/2026/poster/152060" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NeurIPS 2026</a> in <strong>Paris</strong> (poster #P187).`,
    },
    {
      date: "Nov. 27, 2026",
      html: `Our survey <strong>Artificial Intelligence for Modeling and Simulation of Mixed Automated and Human Traffic</strong> is published open access in the <a href="https://doi.org/10.1109/OJITS.2026.3758180" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">IEEE Open Journal of Intelligent Transportation Systems</a>.`,
    },
    {
      date: "Nov. 22, 2026",
      html: `New preprint: <strong>PlanNudge</strong>, a lightweight RL nudge policy that corrects a frozen diffusion-based driving planner. Check out the <a href="https://zerlinwang.github.io/plannudge/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">project page</a> and the preprint on <a href="https://arxiv.org/abs/2611.29123" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">arXiv</a>.`,
    },
    {
      date: "Nov. 16, 2026",
      html: `Defended my PhD thesis <a href="https://research.tudelft.nl/en/publications/safe-and-efficient-control-of-automated-vehicles-in-mixed-autonom/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline"><strong>Safe and Efficient Control of Automated Vehicles in Mixed-Autonomy Traffic: From Theory to Artificial Intelligence</strong></a> at <a href="https://www.tudelft.nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TU Delft</a>.`,
    },
    {
      date: "Sep. 20, 2026",
      html: `Our paper <strong>NOMAD</strong> has been accepted to <a href="https://neurips.cc/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NeurIPS 2026</a>! Check out the <a href="https://nomaddrive.github.io/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">project page</a> and the preprint on <a href="https://arxiv.org/abs/2602.15891" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">arXiv</a>.`,
    },
    {
      date: "Jun. 17, 2026",
      html: `Our paper <strong>DiscoGen</strong> has been accepted to <a href="https://icml.cc/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">ICML 2026</a> in <strong>Seoul, South Korea</strong>! Read the preprint on <a href="https://arxiv.org/abs/2603.17863" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">arXiv</a>.`,
    },
    {
      date: "May. 20, 2026",
      html: `I will be giving a talk at <a href="https://www.tue.nl/en/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Eindhoven University of Technology</a> about <strong>self-play RL</strong> for autonomous driving.`,
    },
    {
      date: "Apr. 1, 2026",
      html: `Gave a talk at <a href="https://Waymo.com/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Waymo UK</a> about <a href="https://nomaddrive.github.io/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NOMAD</a>.`,
    },
    {
      date: "Mar. 18, 2026",
      html: `New preprint: <strong>DiscoGen</strong>, a procedural generator of algorithm discovery tasks for machine learning. <a href="https://arxiv.org/abs/2603.17863" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">arXiv</a>.`,
    },
    {
      date: "Mar. 15, 2026",
      html: `Made the code of <strong>NOMAD</strong> public. Check it out on <a href="https://github.com/nomaddrive/nomad" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">GitHub</a>.`,
    },
    {
      date: "Mar. 10, 2026",
      html: `Gave a talk at <a href="https://motional.com/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Motional</a> about <a href="https://nomaddrive.github.io/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NOMAD</a>.`,
    },
    {
      date: "Feb. 06, 2026",
      html: `Gave a talk at <a href="https://emerge-lab.github.io/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">EMERGE lab</a> about <a href="https://nomaddrive.github.io/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NOMAD</a>.`,
    },
    {
      date: "Oct. 2025",
      html: `Started as a Research Intern at <strong>Toyota Motors Europe</strong>, Belgium, working on VLMs and Transformers for anomaly detection in autonomous driving.`,
    },
    {
      date: "Aug. 2025",
      html: `Joined <strong>Oxford University</strong> as an Exchange PhD student, working with Prof. Shimon Whiteson and Prof. Jakob Foerster on multi-agent reinforcement learning.`,
    },
    {
      date: "Aug. 2025",
      html: `Received the <strong>TU Delft TMI Collaborative Research Grant</strong> for 2025.`,
    },
    {
      date: "2025",
      html: `Paper accepted at <strong>IEEE IROS 2025</strong> on ethical decision-making in automated vehicles.`,
    },
    {
      date: "Aug. 2024",
      html: `Visited <strong>BMW Group</strong>, Germany as a Research Engineer for autonomous driving simulation and safety validation.`,
    },
    {
      date: "2023",
      html: `Awarded the <strong>Best Student Paper Runner-up Award</strong> at IEEE ITSC 2023, Spain.`,
    },
    {
      date: "Jan. 2022",
      html: `Started PhD at <strong>TU Delft</strong>, Netherlands, advised by Prof. Bart van Arem and Dr. Simeon C. Calvert.`,
    },
  ],
  education: [
    {
      school: "Delft University of Technology, Netherlands",
      degree: "PhD Candidate in AI for Autonomous Vehicles",
      dateRange: "2022 - present",
      achievements: [
        "Advisors: Prof. Bart van Arem, Dr. Simeon C. Calvert",
        "IES IROS SYPA Award 2025",
        "TU Delft TMI Grant for Collaborative Research 2025",
      ],
    },
    {
      school: "Oxford University, United Kingdom",
      degree: "PhD Candidate (Exchange)",
      dateRange: "2025 - present",
      achievements: [
        "Research Topic: Multi-agent self-play reinforcement learning for generalizable agents",
        "Advisors: Prof. Shimon Whiteson, Prof. Jakob Foerster",
      ],
    },
    {
      school: "Iran University of Science and Technology",
      degree: "MSc. (Cum Laude, Dean's Award)",
      dateRange: "2014 - 2017",
      achievements: [
        "GPA: 3.94/4.00",
        "Graduate Student Dean's Award",
        "Elite Graduate Student Award – Iran's National Elites Foundation",
      ],
    },
    {
      school: "Iran University of Science and Technology",
      degree: "BSc. (Cum Laude)",
      dateRange: "2010 - 2014",
      achievements: ["GPA: 3.67/4.00"],
    },
  ],
  publications: [
    {
      title:
        "Graph Neural Networks for Intelligent Transportation Systems: A Survey",
      authors: "Rahmani, S., Baghbani, A., Bouguila, N., & Patterson, Z.",
      venue: "IEEE Transactions on Intelligent Transportation Systems",
      year: "2023",
      type: "Journal",
      link: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    },
    {
      title:
        "🏆 A Bi-Level Real-Time Microsimulation Framework for Modeling Two-Dimensional Vehicular Maneuvers",
      authors:
        "Rahmani, S., Neumann, J., Elbert Suryana, L., Theunisse, C., C. Calvert, S., van Arem, B.",
      venue: "IEEE ITSC 2023, Spain",
      year: "2023",
      type: "Conference",
      award: "Best Student Paper Runner-up Award",
      link: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    },
    {
      title:
        "A Human-Reasoning Supervision Framework for Ethical Decision-Making in Automated Vehicles",
      authors:
        "Elbert Suryana, L., Rahmani, S., C. Calvert, S., Zgonnikov, A., van Arem, B.",
      venue: "IEEE IROS 2025",
      year: "2025",
      type: "Conference",
      link: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    },
    {
      title:
        "Assessing the Alignment of Automated Vehicle Decisions with Human Reasons",
      authors:
        "Elbert Suryana, L., Rahmani, S., C. Calvert, S., Zgonnikov, A., van Arem, B.",
      venue: "IEEE RAAI 2025",
      year: "2025",
      type: "Conference",
      link: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    },
    {
      title:
        "Automated Vehicles at Unsignalized Intersections: Safety and Efficiency Implications",
      authors: "Rahmani, S., Xu, G., C. Calvert, S., van Arem, B.",
      venue: "TRR Journal",
      year: "2025",
      type: "Journal",
      link: "https://scholar.google.com/citations?hl=en&user=H9yGoHcAAAAJ&view_op=list_works&sortby=pubdate",
    },
    {
      title:
        "Edge Case Detection in Automated Driving: Methods, Challenges and Future Directions",
      authors:
        "Rahmani, S., Rieder, S., Gelder, E., Sonntag, M., Mallada, J. L., Kalisvaart, S., Hashemi, V., Calvert, S. C.",
      venue: "IEEE Transactions on Intelligent Transportation Systems",
      year: "2026",
      type: "Journal",
      link: "https://doi.org/10.1109/TITS.2026.3715674",
    },
    {
      title: "Procedural Generation of Algorithm Discovery Tasks in Machine Learning",
      authors: "Saeed Rahmani, et al.",
      venue: "ICML 2026",
      year: "2026",
      type: "Conference",
      link: "https://arxiv.org/abs/2603.17863",
    },
    {
      title: "Artificial Intelligence for Modeling and Simulation of Mixed Automated and Human Traffic",
      authors: "Saeed Rahmani, et al.",
      venue: "IEEE Open Journal of Intelligent Transportation Systems",
      year: "2026",
      type: "Journal",
      link: "https://doi.org/10.1109/OJITS.2026.3758180",
    },
    {
      title: "Beyond Conservative Automated Driving in Multi-Agent Scenarios via Coupled Model Predictive Control and Deep Reinforcement Learning",
      authors: "Saeed Rahmani, et al.",
      venue: "IEEE ITSC 2026",
      year: "2026",
      type: "Conference",
      link: "https://arxiv.org/abs/2604.13891",
    },
    {
      title: "Learning to Drive in New Cities Without Human Demonstrations",
      authors: "Saeed Rahmani, et al.",
      venue: "NeurIPS 2026",
      year: "2026",
      type: "Conference",
      link: "https://neurips.cc/virtual/2026/poster/152060",
    },
    {
      title: "Your Diffusion-Based Driving Planner Only Needs a Nudge",
      authors: "Wang, Z., Ma, G., Rahmani, S., et al.",
      venue: "arXiv preprint",
      year: "2026",
      type: "Conference",
      link: "https://arxiv.org/abs/2611.29123",
    },
    {
      title: "A Framework for Human-Reason-Based Trajectory Evaluation in Automated Vehicles",
      authors: "Saeed Rahmani, et al.",
      venue: "2025 5th International Conference on Robotics, Automation, and Artificial Intelligence (RAAI)",
      year: "2025",
      type: "Conference",
      link: "https://doi.org/10.1109/RAAI67517.2025.11423403",
    },
    {
      title: "A Framework for Ethical Decision-Making in Automated Vehicles through Human Reasons-based Supervision",
      authors: "Saeed Rahmani, et al.",
      venue: "arXiv preprint",
      year: "2025",
      type: "Conference",
      link: "https://arxiv.org/abs/2507.23308",
    },
    {
      title: "A Human Reasons-based Supervision Framework for Ethical Decision-Making in Automated Vehicles",
      authors: "Saeed Rahmani, et al.",
      venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems",
      year: "2025",
      type: "Conference",
      link: "https://doi.org/10.1109/IROS60139.2025.11245868",
    },
    {
      title: "Decentralized Modeling of Vehicular Maneuvers and Interactions at Urban Junctions",
      authors: "Saeed Rahmani, et al.",
      venue: "Transportation Research Part B",
      year: "2025",
      type: "Conference",
      link: "https://arxiv.org/abs/2507.21547",
    },
    {
      title: "A Framework for Human-Reason-Aligned Trajectory Evaluation in Automated Vehicles",
      authors: "Saeed Rahmani, et al.",
      venue: "arXiv preprint",
      year: "2025",
      type: "Conference",
      link: "https://arxiv.org/abs/2507.23324",
    },
  ],
};
