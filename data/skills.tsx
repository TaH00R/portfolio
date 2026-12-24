import {
  SiC,
  SiCplusplus,
  SiGo,
  SiPython,
  SiTypescript,
  SiJavascript,
  SiDart,
  SiSpringboot,
  SiFastapi,
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiThreedotjs,
  SiReact,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiMysql,
  SiSqlite,
  SiFirebase,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiGithubactions,
  SiNvidia,
  SiIntellijidea,
  SiPycharm,
  SiPostman,
  SiUv,
  SiJson,
  SiHtml5,
  SiCss,
  SiTailwindcss,
} from "react-icons/si";

import { FaJava } from "react-icons/fa6";

import { VscVscode } from "react-icons/vsc";
import {
  TbWorldPin,
  TbChartHistogram,
  TbApi,
  TbPlugConnected,
  TbNetwork,
} from "react-icons/tb";

export const techStack = [
  {
    title: "languages",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Go", icon: SiGo },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Dart", icon: SiDart },
    ],
  },

  {
    title: "frameworks",
    skills: [
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Flutter", icon: SiFlutter },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Three.js", icon: SiThreedotjs },
      { name: "React Three Fiber", icon: SiReact },
    ],
  },

  {
    title: "databases",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "PostGIS", icon: TbWorldPin },
      { name: "Redis", icon: SiRedis },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "SQLite", icon: SiSqlite },
      { name: "Firebase", icon: SiFirebase },
    ],
  },

  {
    title: "ml / data",
    skills: [
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "OpenCV", icon: SiOpencv },
      { name: "NumPy", icon: SiNumpy },
      { name: "Pandas", icon: SiPandas },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Matplotlib", icon: TbChartHistogram },
    ],
  },

  {
    title: "tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Linux", icon: SiLinux },
      { name: "Docker", icon: SiDocker },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "CUDA", icon: SiNvidia },
      { name: "VS Code", icon: VscVscode },
      { name: "IntelliJ IDEA", icon: SiIntellijidea },
      { name: "PyCharm", icon: SiPycharm },
      { name: "Postman", icon: SiPostman },
      { name: "uv", icon: SiUv },
    ],
  },

  {
    title: "other",
    skills: [
      { name: "REST APIs", icon: TbApi },
      { name: "WebSockets", icon: TbPlugConnected },
      { name: "TCP/IP", icon: TbNetwork },
      { name: "JSON", icon: SiJson },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
];
