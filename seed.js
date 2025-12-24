const mongoose = require("mongoose");
const Task = require("./models/Task");

const tasks = [
  {
    taskName: "Livraison à Midelt",
    description: "Livrer des colis à Midelt avant le 10 décembre.",
    dueDate: new Date("2023-12-10T00:00:00Z"),
    remuneration: 300,
    vehicle: false,
    mode: "automatique",
    taskStatus: "en cours",
  },

  {
    taskName: "Nettoyage de la maison",
    description: "Nettoyer la maison avant l'arrivée des invités.",
    dueDate: new Date("2023-11-25T00:00:00Z"),
    remuneration: 100,
    vehicle: false,
    mode: "manuel",
    taskStatus: "ouverte",

  }
];
mongoose
  .connect("mongodb://localhost:27017/taskme")
  .then(() => {
    console.log("Connexion à MongoDB établie.");
     return Task.insertMany(tasks);
  })
  .then(() => {
    console.log("Données insérées.");
  })
  .catch((error) => {
    console.error("Erreur:", error);
  })
  .finally(() => {
    mongoose.connection.close();
  });
