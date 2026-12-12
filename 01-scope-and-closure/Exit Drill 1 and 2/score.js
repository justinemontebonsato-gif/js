export const createScore = () => {
  let totalPoints = 0;

  return {
    add: (points) => {
      totalPoints += points;
    },

    subtract: (points) => {
      totalPoints -= points;
    },

    get: () => {
      return totalPoints;
    },
  };
};
