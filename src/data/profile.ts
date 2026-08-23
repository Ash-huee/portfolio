import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Rigel Kent L. Mampusti",
  contact: {
    email: "kent.mampusti42@gmail.com",
    phone: "0927 168 4727",
    location: "Salawag, Dasmarinas, Cavite, Philippines",
    linkedin: "https://www.linkedin.com/in/rigel-kent-mampusti-b74055242/",
    github: "https://github.com/Ash-huee",
    whatsapp: "https://wa.me/639271684727",
    viber: "viber://chat?number=%2B639271684727",
  },
  targetRoles: ["Network Engineer", "Systems Engineer", "IT Infrastructure Support"],
  summary:
    "IT graduate with hands-on network infrastructure experience, including Cisco switch configuration, wireless Access Point upgrades, and fiber-optic cabling installation. Comfortable working on-site with cross-functional teams to plan, deploy, and troubleshoot LAN/WAN infrastructure. Looking to grow into a Network/Systems Engineer role.",
  bio: [
    "I'm an Information Technology graduate from Mapua University with hands-on experience across the network infrastructure lifecycle — configuring Cisco switches, upgrading wireless access points, and supervising fiber-optic cabling installations for LAN/WAN build-outs.",
    "Through my roles at Nexus Technologies, I've supported enterprise clients including Wells Fargo and Petron Corp., working on-site with cross-functional teams to plan deployments, provision workstations, and resolve hardware issues under real deadlines.",
    "I'm now looking to grow into a Network Engineer or Systems Engineer role, backed by a foundation in ITSM practices — incident, change, and asset management — and Coursera certifications in system administration and agile project management.",
  ],
  languages: [
    { name: "Filipino", proficiency: "Native" },
    { name: "English", proficiency: "Fluent" },
  ],
  skillCategories: [
    {
      id: "networking-systems",
      label: "Networking & Systems",
      skills: [
        {
          name: "Cisco switches",
          note: "Configured switches as part of hands-on LAN/WAN infrastructure work.",
        },
        { name: "OSPF" },
        { name: "SNMP" },
        { name: "STP" },
        { name: "LAN/WAN infrastructure" },
        { name: "Windows Server" },
        {
          name: "Hardware Troubleshooting",
          note: "Diagnosed and resolved hardware malfunctions at Nexus Technologies, specializing in thermal printer repair.",
        },
        {
          name: "PC Cloning",
          note: "Executed mass OS migrations (Windows 10 → 11) and PC cloning for Petron Corp.",
        },
      ],
    },
    {
      id: "infrastructure-deployment",
      label: "Infrastructure Deployment",
      skills: [
        {
          name: "Wireless Access Point (AP) upgrades",
          note: "Conducted site inspections and business meetings to plan and execute wireless AP upgrades.",
        },
        {
          name: "Fiber optic cabling installation",
          note: "Supervised physical infrastructure teams installing fiber optic cabling for LAN/WAN build-outs.",
        },
        {
          name: "Workstation provisioning",
          note: "Provisioned user workstations and deployed laptop docking stations for Wells Fargo.",
        },
        {
          name: "Cable management",
          note: "Executed workstation deployments with precise cable management under strict deadlines.",
        },
      ],
    },
    {
      id: "it-service-management",
      label: "IT Service Management",
      skills: [
        { name: "ITSM" },
        { name: "Incident Management" },
        { name: "IT Asset Management" },
        { name: "Change Management" },
      ],
    },
    {
      id: "programming",
      label: "Programming",
      skills: [{ name: "HTML" }, { name: "CSS" }, { name: "C++" }, { name: "JavaScript" }, { name: "SQL" }],
    },
    {
      id: "tools-platforms",
      label: "Tools & Platforms",
      skills: [{ name: "SAS" }, { name: "Alteryx" }],
    },
  ],
  experience: [
    {
      id: "nexus-it-support-wells-fargo",
      role: "IT Support",
      client: "Wells Fargo",
      company: "Nexus Technologies",
      location: "Makati",
      period: {
        start: "2026-05",
        end: "2026-06",
        display: "May 2026 – June 2026",
      },
      highlights: [
        "Managed physical setup/optimization of user workstations, deployed laptop docking stations, decommissioned legacy networking hubs",
        "Collaborated with technical teams on hardware deployments under strict deadlines",
        "Executed workstation provisioning with precise cable management",
      ],
    },
    {
      id: "nexus-it-intern",
      role: "IT Intern",
      company: "Nexus Technologies",
      location: "Makati",
      period: {
        start: "2025-07",
        end: "2025-10",
        display: "July 2025 – October 2025",
      },
      highlights: [
        "Conducted site inspections and business meetings to plan/execute wireless AP upgrades",
        "Supervised physical infrastructure teams installing fiber optic cabling for LAN/WAN build-outs",
        "Executed mass OS migrations (Windows 10 → 11) and PC cloning for Petron Corp.",
        "Diagnosed and resolved hardware malfunctions, specializing in thermal printer repair",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Mapua University",
      graduationDate: "2026-06-17",
    },
  ],
  academicProject: {
    title:
      "Assessing the Security and Architectural Frameworks of Self-Driving Cars in Smart Cities",
    institution: "Mapua University",
    summary:
      "Reviewed autonomous vehicle security in smart cities, focusing on LiDAR technology and communication protocols.",
    focusAreas: [
      "Autonomous vehicle security",
      "LiDAR technology",
      "Communication protocols",
    ],
  },
  certificates: [
    {
      id: "coursera-system-administration-it-infrastructure-services",
      name: "System Administration and IT Infrastructure Services",
      platform: "Coursera",
      issuedAt: "2025-11-11",
    },
    {
      id: "coursera-agile-project-management",
      name: "Agile Project Management",
      platform: "Coursera",
      issuedAt: "2025-03-14",
    },
    {
      id: "coursera-machine-learning-for-all",
      name: "Machine Learning for All",
      platform: "Coursera",
      issuedAt: "2024-01-16",
    },
    {
      id: "coursera-operating-systems-becoming-a-power-user",
      name: "Operating Systems and You: Becoming a Power User",
      platform: "Coursera",
      issuedAt: "2023-10-15",
    },
  ],
  projects: [
    {
      id: "av-security-smart-cities",
      title:
        "Assessing the Security and Architectural Frameworks of Self-Driving Cars in Smart Cities",
      category: "Research",
      shortDescription:
        "Security analysis of autonomous vehicle frameworks in smart city environments, focusing on LiDAR sensor vulnerabilities and V2X communication protocols.",
      fullDescription:
        "This academic research project examined the security and architectural frameworks of self-driving cars operating within smart city ecosystems. The study focused on identifying attack vectors targeting LiDAR perception systems and Vehicle-to-Everything (V2X) communication protocols, including DSRC and C-V2X standards. Methodology included threat modeling using STRIDE, literature review of known LiDAR spoofing and jamming techniques, and analysis of authentication mechanisms in IEEE 802.11p/WAVE and 3GPP Release 14+ C-V2X standards. Findings highlighted the need for sensor fusion redundancy, certificate-based authentication for V2X messages, and intrusion detection systems tailored for vehicular networks.",
      tools: [
        "Threat Modeling (STRIDE)",
        "LiDAR Security Analysis",
        "V2X Protocols (DSRC, C-V2X)",
        "IEEE 802.11p",
        "3GPP Release 14+",
      ],
      link: undefined,
      image: undefined,
    },
  ],
};
