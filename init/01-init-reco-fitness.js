// Initialisation des collections et index Mongo pour le service Reco-Fitness.
// Execute par /docker-entrypoint-initdb.d/ au premier demarrage du container
// (volume vide). Idempotent : createIndex est idempotent ; createCollection
// echoue silencieusement si la collection existe deja (filtre defensif).
//
// Reference fonctionnelle : MSPR-Reco-Fitness app/db/init_mongo.py.

const target = db.getSiblingDB("reco_fitness");

const collections = [
  "user_fitness_profiles",
  "workout_programs",
  "recommendation_history",
];

const existing = target.getCollectionNames();
collections.forEach((name) => {
  if (!existing.includes(name)) {
    target.createCollection(name);
  }
});

// Un seul profil fitness par utilisateur (upsert s'appuie dessus).
target.user_fitness_profiles.createIndex(
  { user_id: 1 },
  { unique: true, name: "user_id_unique" }
);

// Lecture par utilisateur, du plus recent au plus ancien.
target.workout_programs.createIndex(
  { user_id: 1, created_at: -1 },
  { name: "user_recent" }
);
target.recommendation_history.createIndex(
  { user_id: 1, created_at: -1 },
  { name: "user_recent" }
);
