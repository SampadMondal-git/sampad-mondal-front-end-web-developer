// Front-End Icons
import htmlIcon from "../assets/html-5.svg";
import cssIcon from "../assets/css.svg";
import jsIcon from "../assets/javascript.svg";
import reactIcon from "../assets/react.svg";
import nextjsIcon from "../assets/nextjs.svg";
import tsIcon from "../assets/typescript.svg";
import sassIcon from "../assets/sass.svg";
import tailwindIcon from "../assets/tailwind-css.svg";
import bootstrapIcon from "../assets/bootstrap.svg";
import framer_motionIcon from "../assets/framer-motion.svg";
// Back-End Icons
import nodejsIcon from "../assets/node-js.svg";
import expressIcon from "../assets/express-js.svg";
// DB Icons
import mongodbIcon from "../assets/mongodb.svg";
import mysqlIcon from "../assets/mysql.svg";
// Additional Icons
import gitIcon from "../assets/git.svg";
import githubIcon from "../assets/github.svg";

type Skill = {
  icon: string;
  name: string;
  link?: string;
}

const frontendSkills: Skill[] = [
  { icon: htmlIcon, name: "HTML5", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { icon: cssIcon, name: "CSS3", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { icon: jsIcon, name: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { icon: reactIcon, name: "React", link: "https://react.dev/" },
  { icon: nextjsIcon, name: "Next.js", link: "https://nextjs.org/" },
  { icon: sassIcon, name: "Sass", link: "https://sass-lang.com/" },
  { icon: bootstrapIcon, name: "Bootstrap", link: "https://getbootstrap.com/" },
  { icon: tailwindIcon, name: "Tailwind", link: "https://tailwindcss.com/" },
  { icon: tsIcon, name: "TypeScript", link: "https://www.typescriptlang.org/" },
  { icon: framer_motionIcon, name: "Framer Motion", link: "https://www.framer.com/motion/" },
];

const backendSkills: Skill[] = [
  { icon: nodejsIcon, name: "Node.js", link: "https://nodejs.org/en/" },
  { icon: expressIcon, name: "Express.js", link: "https://expressjs.com/" },
]

const databaseSkills: Skill[] = [
  { icon: mongodbIcon, name: "MongoDB", link: "https://www.mongodb.com/" },
  { icon: mysqlIcon, name: "MySQL", link: "https://www.mysql.com/" },
]

const additionalSkills: Skill[] = [
  { icon: gitIcon, name: "Git", link: "https://git-scm.com/" },
  { icon: githubIcon, name: "GitHub", link: "https://github.com/" },
]

function pick(skills: Skill[], names: string[]): Skill[] {
  return skills.filter(s => names.includes(s.name));
}

const usingNow = [
  ...pick(frontendSkills, ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "Tailwind"])
];

const learning = [
  ...pick(frontendSkills, ["TypeScript", "Framer Motion"])
];

const upNext = [
  ...pick(frontendSkills, ["Next.js", "Sass"]), ...pick(backendSkills, ["Node.js", "Express.js"]), ...pick(databaseSkills, ["MongoDB", "MySQL"])
];

const others = [
  ...pick(additionalSkills, ["Git", "GitHub"])
];

function Skills() {
  return (
    <section id="Skills" className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 lg:mb-20 max-w-3xl mx-auto text-center">
        <h1 className="text-2xl sm:text-3xl lg:text-3xl font-bold">
          &lt;Skills & Technologies /&gt;
        </h1>
        <p className="text-sm sm:text-base text-gray-700">
          A comprehensive overview of my technical toolkit and learning journey
        </p>
      </div>

      {/* Current Stack */}
      <div className="max-w-6xl mx-auto mb-16 sm:mb-20 lg:mb-24">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-xl font-light mb-2">Primary Stack</h3>
          <p className="text-xs sm:text-sm text-gray-700">Technologies I currently work with</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {usingNow.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center group">
              <div className="flex items-center justify-center mb-3 sm:mb-4 w-12 h-12 sm:w-12 sm:h-12 rounded-full border border-gray-500 group-hover:border-gray-300 group-hover:bg-[#f9fafb] transition-all duration-300 ease-in-out cursor-pointer">
                <a href={skill.link} target="_blank" rel="noopener noreferrer">
                  <img src={skill.icon} alt={skill.name} className="w-7 h-7 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-110"/>
                </a>
              </div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-center">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning & Future Skills */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-16">
        {/* Currently Learning */}
        <div className="space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="w-10 sm:w-12 h-10 sm:h-12 mx-auto mb-4 flex items-center justify-center rounded-full border border-gray-200">
              <i className="fa-solid fa-book-open text-sm sm:text-lg"></i>
            </div>
            <h3 className="text-lg sm:text-xl font-light mb-2">Currently Learning</h3>
            <p className="text-xs sm:text-sm text-gray-700">Skills I'm actively developing</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {learning.map((skill) => (
              <div key={skill.name} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-full border border-gray-500">
                <div className="w-10 sm:w-12 h-10 sm:h-12 flex-shrink-0 flex items-center justify-center rounded-full border border-gray-500 hover:border-gray-300 hover:bg-[#f9fafb] transition-all duration-300 ease-in-out cursor-pointer">
                  <a href={skill.link} target="_blank" rel="noopener noreferrer">
                    <img src={skill.icon} alt={skill.name} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                </div>
                <span className="font-medium text-xs sm:text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Up Next */}
        <div className="space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="w-10 sm:w-12 h-10 sm:h-12 mx-auto mb-4 flex items-center justify-center rounded-full border border-gray-200">
              <i className="fa-solid fa-arrow-right text-sm sm:text-lg"></i>
            </div>
            <h3 className="text-lg sm:text-xl font-light mb-2">Future Focus</h3>
            <p className="text-xs sm:text-sm text-gray-700">Technologies I plan to master next</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {upNext.map((skill) => (
              <div key={skill.name} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-full border border-gray-500">
                <div className="w-10 sm:w-12 h-10 sm:h-12 flex-shrink-0 flex items-center justify-center rounded-full border border-gray-500 hover:border-gray-300 hover:bg-[#f9fafb] transition-all duration-300 ease-in-out cursor-pointer">
                  <a href={skill.link} target="_blank" rel="noopener noreferrer">
                    <img src={skill.icon} alt={skill.name} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                </div>
                <span className="font-medium text-xs sm:text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Skills */}
      <div className="max-w-3xl mx-auto mt-16 sm:mt-20 lg:mt-24">
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-xl font-light mb-3">Development Tools</h3>
          <p className="text-xs sm:text-sm text-gray-700">Essential tools for modern development workflows</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {others.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center text-center">
              <div className="w-12 sm:w-12 h-12 sm:h-12 flex items-center justify-center mb-2 sm:mb-3 rounded-full border border-gray-500 hover:border-gray-300 hover:bg-[#f9fafb] transition-all duration-300 ease-in-out cursor-pointer">
                <a href={skill.link} target="_blank" rel="noopener noreferrer">
                  <img src={skill.icon} alt={skill.name} className="w-6 h-6 sm:w-8 sm:h-8" />
                </a>
              </div>
              <p className="text-xs sm:text-sm font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="max-w-4xl mx-auto mt-16 sm:mt-20 lg:mt-24 pt-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4 text-center">
          <div className="flex-1">
            <div className="text-xl sm:text-2xl font-light mb-2">{usingNow.length}+</div>
            <p className="text-xs sm:text-sm text-gray-700">Core Technologies</p>
          </div>
          <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
          <div className="flex-1">
            <div className="text-xl sm:text-2xl font-light mb-2">{learning.length}+</div>
            <p className="text-xs sm:text-sm text-gray-700">In Progress</p>
          </div>
          <div className="w-px h-12 bg-gray-200 hidden sm:block"></div>
          <div className="flex-1">
            <div className="text-xl sm:text-2xl font-light mb-2">{upNext.length}+</div>
            <p className="text-xs sm:text-sm text-gray-700">Future Skills</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills