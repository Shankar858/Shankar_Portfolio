export const personalDetails = {
  name: "M. SHANKAR",
  roleTitles: [
    "Embedded Systems Engineer",
    "IoT Developer",
    "AI/ML Enthusiast"
  ],
  bio: "Passionate Electronics and Communication Engineering student specializing in Embedded Systems, IoT, microcontroller programming, and intelligent hardware solutions. I enjoy designing embedded applications that bridge hardware and software to solve real-world engineering problems.",
  location: "Erode, Tamil Nadu, India",
  phone: "+91 7548829477",
  email: "mohanmshankar@gmail.com",
  linkedin: "https://linkedin.com/in/m-shankar-mohan-441a362a2",
  github: "https://github.com/Shankar858",
  languages: ["English", "Tamil"],
  willingToRelocate: true,
  college: "M.P. Nachimuthu M. Jaganathan Engineering College, Chennimalai, Erode",
  degree: "B.E. Electronics and Communication Engineering",
  year: "3rd Year",
  cgpa: "6.0"
};

export const stats = [
  { label: "Projects Completed", value: 4, suffix: "" },
  { label: "Industry Internships", value: 2, suffix: "" },
  { label: "National Hackathon", value: 1, suffix: " Participant" },
  { label: "Domain Passion", value: 100, suffix: "%" }
];

export const focusAreas = [
  {
    title: "Embedded Systems",
    desc: "Architecting microcontroller firmware, register-level drivers, and real-time execution pipelines.",
    icon: "Cpu"
  },
  {
    title: "IoT & Networking",
    desc: "Connecting sensors to cloud nodes via wireless protocols, LoRaWAN, Wi-Fi, and serial buses.",
    icon: "Wifi"
  },
  {
    title: "Sensors & Actuators",
    desc: "Interfacing analog/digital sensors, signal conditioning, ADC sampling, and pulse-width motor control.",
    icon: "Activity"
  },
  {
    title: "AI & Signal Processing",
    desc: "Deploying lightweight ML algorithms, computer vision, and NLP digit & pattern recognition.",
    icon: "Brain"
  },
  {
    title: "Circuit Design",
    desc: "Schematic capture, PCB layout flow, power management, and noise decoupling design.",
    icon: "Zap"
  },
  {
    title: "Microcontrollers",
    desc: "Hands-on mastery of AVR (Arduino), ESP32, STM32, ARM Cortex architecture & peripheral buses.",
    icon: "Microchip"
  }
];

export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code",
    skills: [
      { name: "C", level: 90, icon: "FileCode" },
      { name: "C++", level: 85, icon: "FileCode" },
      { name: "Python", level: 80, icon: "FileCode" }
    ]
  },
  {
    id: "embedded",
    title: "Embedded & Hardware",
    icon: "Cpu",
    skills: [
      { name: "Microcontroller Programming", level: 95, icon: "Cpu" },
      { name: "Arduino Platform", level: 92, icon: "Radio" },
      { name: "Sensor Integration", level: 90, icon: "Activity" },
      { name: "Real-Time Systems", level: 85, icon: "Clock" }
    ]
  },
  {
    id: "web",
    title: "Web & Software",
    icon: "Globe",
    skills: [
      { name: "HTML5", level: 90, icon: "Layout" },
      { name: "CSS3 / Tailwind", level: 88, icon: "Palette" },
      { name: "JavaScript (ES6+)", level: 85, icon: "Code2" },
      { name: "React", level: 80, icon: "Component" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "GitHub", level: 90, icon: "GitBranch" },
      { name: "VS Code", level: 95, icon: "Terminal" },
      { name: "Figma", level: 85, icon: "PenTool" },
      { name: "Antigravity", level: 88, icon: "Box" }
    ]
  }
];

export const projects = [
  {
    id: "car-parking",
    title: "Smart Car Parking System",
    category: "embedded",
    image: "https://images.unsplash.com/photo-1506521782020-18925f444d47?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Arduino-based automated car parking solution with sensor-driven slot detection and real-time OLED status indication.",
    fullDesc: "Developed an intelligent automated parking system engineered around Arduino AVR microcontrollers. Uses IR occupancy sensors and ultrasonic rangefinders at gate barriers to dynamically monitor slot availability, trigger automated servo barriers, and broadcast real-time slot telemetry to a high-contrast display.",
    tech: ["Arduino AVR", "IR Sensors", "Ultrasonic", "Servo Motors", "C++", "OLED Display"],
    github: "https://github.com/Shankar858/smart-car-parking",
    highlights: [
      "Real-time slot occupancy tracking with sub-10ms sensor response",
      "Automated servo gate barrier state machine",
      "Low power consumption sleep mode idle optimization",
      "Clean modular C++ driver structure for sensor polling"
    ],
    schematic: {
      mcu: "ATmega328P / Arduino Uno",
      power: "5V Regulated DC Supply",
      sensors: "4x IR Obstacle Sensors, 1x HC-SR04 Ultrasonic",
      actuators: "2x SG90 Servo Motors, 1x 16x2 I2C LCD / OLED",
      bus: "I2C, GPIO, PWM"
    }
  },
  {
    id: "resume-screening",
    title: "Resume Screening System",
    category: "ai",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Built a machine learning model to automate resume filtering, leveraging NLP techniques to rank candidates based on job requirements.",
    fullDesc: "Designed an automated candidate filtering engine that ingests resumes in PDF and DOCX formats, cleans raw text via natural language processing pipeline, extracts candidate technical competencies, and computes TF-IDF cosine similarity scores to automatically rank resumes against job descriptions.",
    tech: ["Python", "NLP", "Scikit-Learn", "NLTK", "TF-IDF", "React", "Flask"],
    github: "https://github.com/Shankar858/resume-screening-system",
    highlights: [
      "Automated keyword vectorization & TF-IDF similarity calculation",
      "Extracted technical skill entities with regex and NLP tokenization",
      "Interactive candidate ranking dashboard UI",
      "Reduces initial recruitment parsing time by over 80%"
    ],
    schematic: {
      mcu: "Host Server / Python Runtime",
      power: "Cloud / Web Microservice",
      sensors: "Text Parser / Document Ingestion Engine",
      actuators: "Cosines Match Scorer & Web Dashboard",
      bus: "REST API, JSON"
    }
  },
  {
    id: "number-detection",
    title: "AI Number Detection System",
    category: "ai",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Created an AI/ML-based digit recognition system using image processing algorithms for accurate number identification.",
    fullDesc: "Engineered a high-precision computer vision pipeline capable of detecting and recognizing numerical digits from live camera feed or static images. Implemented adaptive thresholding, contour extraction, and a Convolutional Neural Network (CNN) for real-time digit classification.",
    tech: ["Python", "OpenCV", "TensorFlow / Keras", "CNN", "Image Processing"],
    github: "https://github.com/Shankar858/ai-number-detection",
    highlights: [
      "High accuracy custom CNN trained on handwritten digit datasets",
      "OpenCV bounding box contour localization for multi-digit frames",
      "Real-time video frame processing at 30 FPS",
      "Noise filtering & contrast enhancement preprocessing pipeline"
    ],
    schematic: {
      mcu: "AI Edge Device / Workstation",
      power: "USB Power Input",
      sensors: "CMOS Optical Camera Feed",
      actuators: "On-Screen Bounding Box & Class Output",
      bus: "MIPI-CSI / USB Camera Stream"
    }
  },
  {
    id: "poaching-detection",
    title: "Deforestation & Wildlife Poaching Detection",
    category: "embedded",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Designed an IoT-enabled environmental monitoring system to detect deforestation activity and wildlife poaching threats in real time.",
    fullDesc: "Architected a low-power, wide-area IoT environmental safety node network deployed in remote forest areas. Interfaced acoustic sound sensors (chainsaw acoustic frequency detection) and PIR motion sensors with an ESP32 microcontroller, transmitting instant emergency geo-alerts over LoRa / GSM networks.",
    tech: ["ESP32 / Arduino", "Acoustic Sensors", "PIR Motion", "GSM / LoRaWAN", "Sensor Fusion", "Cloud IoT"],
    github: "https://github.com/Shankar858/deforestation-poaching-detection",
    highlights: [
      "Acoustic frequency spectrum analysis for chainsaw noise signature detection",
      "Long-range LoRaWAN telemetry transmission in low-connectivity zones",
      "Solar charging power optimization circuit for autonomous field deployment",
      "Cloud dashboard integration with SMS alert notifications"
    ],
    schematic: {
      mcu: "ESP32 Dual-Core Tensilica LX6",
      power: "3.7V Li-Ion Battery + Solar MPPT Charger",
      sensors: "High-Gain Electret Microphone, PIR Infrared, Vibration Sensor",
      actuators: "SIM800L GSM Module / SX1278 LoRa Transceiver",
      bus: "SPI, UART, ADC"
    }
  }
];

export const internships = [
  {
    company: "Adventure Technologies",
    role: "Embedded Systems Intern",
    period: "Recent",
    type: "Industry Internship",
    description: "Gained hands-on experience in embedded systems development, hardware-firmware integration, sensor calibration protocols, and real-time application deployment.",
    highlights: [
      "Developed C/C++ firmware modules for sensor data acquisition",
      "Assisted in hardware debugging, signal integrity tests, and breadboard prototyping",
      "Collaborated with senior engineers on real-time task execution"
    ]
  },
  {
    company: "Elite Technologies",
    role: "Embedded Hardware & Firmware Intern",
    period: "Recent",
    type: "Industry Internship",
    description: "Worked on embedded hardware projects, strengthening skills in circuit design, component selection, and microcontroller-based automation solutions.",
    highlights: [
      "Analyzed circuit schematics and verified PCB layout pinouts",
      "Programmed peripheral interfaces (UART, SPI, I2C) for microcontroller communication",
      "Participated in hardware validation and troubleshooting procedures"
    ]
  }
];

export const achievements = [
  {
    title: "National Level Hackathon",
    category: "Competition",
    description: "Participated in a national-level hackathon, collaborating in a cross-functional team to develop a working prototype under time constraints.",
    icon: "Trophy"
  },
  {
    title: "Technical Paper Presentation",
    category: "Academic",
    description: "Presented a technical paper at a college-level academic event, focusing on innovations in embedded automation and IoT system architectures.",
    icon: "FileText"
  },
  {
    title: "Circuit Debugging Champion",
    category: "Technical Skill",
    description: "Demonstrated top-tier proficiency in circuit debugging and fault identification during technical college competitions.",
    icon: "Zap"
  },
  {
    title: "Technical Quiz Competitor",
    category: "Knowledge",
    description: "Participated in technical quiz competitions, showcasing core Electronics and Communication Engineering (ECE) and embedded domain knowledge.",
    icon: "Award"
  }
];

export const education = {
  degree: "B.E. Electronics and Communication Engineering",
  institution: "M.P. Nachimuthu M. Jaganathan Engineering College",
  location: "Chennimalai, Erode, Tamil Nadu",
  status: "Currently in 3rd Year",
  cgpa: "6.0",
  coursework: [
    "Embedded Systems Architecture",
    "Microcontrollers & Microprocessors (8051, AVR, ARM)",
    "Digital Signal Processing (DSP)",
    "Wireless Sensor Networks & IoT",
    "VLSI Design & Logic Circuits",
    "Communication Engineering"
  ]
};
