# Sous-projet 3 — CMS Sanity pour Tarifs (Design)

**Date :** 2026-07-01
**Contexte :** Suite du sous-projet 2 (Accueil + Tarifs, commits `c12f2de`..`9bf9585`). Ce document couvre l'intégration de Sanity CMS pour rendre les tarifs éditables sans coder. Reste du contenu (Accueil, futures pages, avis) reste statique pour l'instant.

## Périmètre

- Rendre éditables via Sanity Studio : les formules de tarifs affichées sur `/tarifs` (filière, variante, prix, mise en avant).
- Hors périmètre : textes Accueil, avis clients, contenu des pages du sous-projet 2bis (pas encore écrites), mention CPF et formulaire de contact (restent statiques/codés en dur).
- Studio embarqué dans le projet Next.js existant (`/studio`), pas de déploiement séparé.
- Revalidation ISR à 60s (pas de webhook temps réel).

## Setup Sanity (à faire par l'utilisateur)

1. Créer un compte sur sanity.io (gratuit).
2. Créer un nouveau projet, dataset `production`.
3. Récupérer le Project ID (visible dans le dashboard sanity.io).
4. Ajouter dans `.env.local` (fichier à créer à la racine, non commité) :
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=<project-id>
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

## Schéma de contenu

Type de document `formule` :
- `filiere` : string, une valeur parmi "Permis B", "Conduite Accompagnée (AAC)", "Boîte Automatique", "Code de la route".
- `variante` : string (ex : "Sans le code", "Avec le code", "Code seul").
- `prix` : number (en euros, sans le symbole).
- `misEnAvant` : boolean, optionnel, remplace le badge "★ Formule la plus choisie" codé en dur du sous-projet 2 (une seule formule doit l'avoir à `true` à la fois — vérifié côté Studio, pas de contrainte technique bloquante).

## Intégration technique

- Dépendances ajoutées : `sanity`, `next-sanity`, `@sanity/vision` (dev, pour tester des requêtes GROQ dans le Studio).
- `lib/sanity/client.ts` : client Sanity configuré avec les variables d'environnement, exporté pour les fetchs côté serveur.
- `sanity.config.ts` (racine) : config du Studio, schéma `formule` enregistré.
- `app/studio/[[...tool]]/page.tsx` : route Next.js qui monte le composant Studio (pattern standard `next-sanity`).
- `app/tarifs/page.tsx` : remplace le tableau `GROUPS` codé en dur par un fetch GROQ (`*[_type == "formule"]`), regroupement par `filiere` fait côté code (même logique d'affichage qu'avant). `export const revalidate = 60`.
- `FormuleGroup` et `PricingCard` ne changent pas (mêmes props qu'au sous-projet 2).
- Si le dataset Sanity est vide (pas encore de contenu saisi), la page affiche une liste vide sans crasher — l'utilisateur doit remplir le Studio après le déploiement pour voir les tarifs apparaître.

## Hors périmètre

- Webhook de revalidation instantanée.
- Édition d'autres contenus (Accueil, avis, pages 2bis).
- Authentification/permissions avancées du Studio (accès par défaut = compte Sanity du projet).
- Migration automatique des données existantes du sous-projet 2 vers Sanity — l'utilisateur ressaisit les 7 formules manuellement dans le Studio après déploiement (ou je peux fournir un script de seed si demandé plus tard).
