createScore = () => {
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

const jus = createScore();
const ana = createScore();

jus.add(10);
jus.add(5);
jus.subtract(3);
ana.add(7);

console.log(jus.get()); // 12
console.log(ana.get()); // 7
console.log(jus.score); // undefined