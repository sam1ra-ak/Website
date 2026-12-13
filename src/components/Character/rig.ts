/**
 * Values the scroll animations (GSAP) change and the 3D scene reads every frame.
 * Keeping them in one plain object lets GSAP tween them like any other numbers.
 */
export const rig = {
  rotY: 0, // turn of the whole character
  rotX: 0,
  camZ: 4.2, // camera distance
  camY: 1.25, // camera height
  lookY: 1.15, // where the camera looks
  desk: 0, // 0 = desk hidden below, 1 = desk in place
  lights: 0, // 0 = dark, 1 = lights on (intro)
};
