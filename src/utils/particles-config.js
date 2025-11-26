export const particlesConfig = {
  particles: {
    number: { value: 180, density: { enable: true, value_area: 900 } },
    color: { value: "#A6E6B3" },
    opacity: { value: 0.4 },
    size: { value: 2, random: true },
    line_linked: {
      enable: true,
      distance: 140,
      color: "#A6E6B3",
      opacity: 0.3,
      width: 1,
    },
    move: { enable: true, speed: 1.1, out_mode: "out" },
  },
  interactivity: {
    detect_on: "canvas",
    events: { onhover: { enable: true, mode: "grab" } }
  },
  retina_detect: true,
};
