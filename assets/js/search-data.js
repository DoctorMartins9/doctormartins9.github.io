// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Journal articles and conference papers in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Human motion estimation, markerless gait analysis, robot safety, and embedded perception.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-student-projects",
          title: "Student Projects",
          description: "Research and applied projects available for students.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/proposals/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Teaching, mentoring, and course support activities at the University of Verona.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "projects-human-motion-estimation-and-filtering",
          title: 'Human Motion Estimation and Filtering',
          description: "A research line on robust human motion modelling, from noisy pose refinement to sparse sensing and multiview tracking.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-markerless-gait-analysis-and-digital-motor-assessment",
          title: 'Markerless Gait Analysis and Digital Motor Assessment',
          description: "From edge-deployed gait analysis to clinically grounded movement assessment for telemedicine and rehabilitation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-human-robot-collaboration-and-industrial-safety",
          title: 'Human-Robot Collaboration and Industrial Safety',
          description: "Real-time perception, robust tracking, and collision prediction for shared industrial workcells.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-edge-ai-systems-verification-and-deployment",
          title: 'Edge AI Systems, Verification, and Deployment',
          description: "Efficient platforms, benchmarking, and adaptive video analytics for real-world perception.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "teachings-programming-for-cyber-physical-systems",
          title: 'Programming for Cyber-Physical Systems',
          description: "Adjunct teaching activity for the BSc in Computer Engineering for Robotics and Intelligent Systems.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals.html";
            },},{id: "teachings-digital-human-modeling-under-real-world-constraints",
          title: 'Digital Human Modeling Under Real-World Constraints',
          description: "PhD course (2.5 ECTS) for the PhD programme in Intelligent Systems Engineering.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/digital-human-modeling.html";
            },},{id: "teachings-teaching-assistant-activities",
          title: 'Teaching Assistant Activities',
          description: "Teaching support across programming and computer engineering courses.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning.html";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
