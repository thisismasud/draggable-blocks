export const uidgenerator = () => {
  return Math.random(Date.now()).toString(36).slice(2, 8);
};
