const rules = [
  { if: ["G1", "G2"], then: "K1", cf: 0.9 },
  { if: ["G10"], then: "K1", cf: 0.8 },
  { if: ["G1", "G10"], then: "K1", cf: 0.85 },

  { if: ["G3"], then: "K2", cf: 0.8 },
  { if: ["G9"], then: "K2", cf: 0.75 },
  { if: ["G3", "G9"], then: "K2", cf: 0.85 },

  { if: ["G4"], then: "K3", cf: 0.8 },
  { if: ["G8"], then: "K3", cf: 0.75 },
  { if: ["G4", "G8"], then: "K3", cf: 0.9 },

  { if: ["G7"], then: "K6", cf: 0.9 },
  { if: ["G4", "G7"], then: "K6", cf: 0.85 },

  { if: ["G5"], then: "K4", cf: 0.9 },
  { if: ["G5", "G10"], then: "K4", cf: 0.8 },

  { if: ["G6"], then: "K5", cf: 0.85 },
  { if: ["G6", "G3"], then: "K5", cf: 0.8 }
];

module.exports = rules;
