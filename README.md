# MSPR-HealthAI-Coach-MongoDB

Initialisation des collections et index MongoDB, partie de la plateforme HealthAI Coach (MSPR2).

Sert exclusivement le service `MSPR-Reco-Fitness` (profils, programmes, historique).

## Collections

| Collection | Description |
|------------|-------------|
| `user_fitness_profiles` | Profils fitness (objectif, équipement, limitations). `user_id` unique |
| `workout_programs` | Programmes générés par utilisateur |
| `recommendation_history` | Historique des recommandations + feedback |

## Image

```
ghcr.io/whitefoxxyt/mspr-mongodb:latest
```

Construite à partir de `mongo:7-jammy` avec les scripts d'init copiés dans `/docker-entrypoint-initdb.d/`. Les scripts ne s'exécutent qu'au premier démarrage (volume de données vide).

## Démarrage

```bash
docker build -t mspr-mongodb .
docker run -d --name mspr-mongodb -p 27017:27017 mspr-mongodb
```

Ou via le `docker-compose.yml` racine de MSPR (recommandé).

## Vérification

```bash
docker exec mspr-mongodb mongosh --quiet --eval '
  const t = db.getSiblingDB("reco_fitness");
  print(t.getCollectionNames());
  print(t.user_fitness_profiles.getIndexes().map(i => i.name));
'
```
