import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.php/", destination: "/", permanent: true },
      { source: "/index.php/nous-contacter/", destination: "/contact", permanent: true },
      { source: "/index.php/notre-equipe/", destination: "/notre-equipe", permanent: true },
      { source: "/index.php/programme-de-formation/", destination: "/permis-b", permanent: true },
      { source: "/index.php/code/", destination: "/code-de-la-route", permanent: true },
      { source: "/index.php/voitures/", destination: "/notre-equipe#notre-flotte", permanent: true },
      {
        source: "/index.php/voitures-classiques/",
        destination: "/notre-equipe#notre-flotte",
        permanent: true,
      },
      {
        source: "/index.php/notice-aac-et-cs/",
        destination: "/permis-aac#modalites",
        permanent: true,
      },
      { source: "/index.php/conduite-accompagnee/", destination: "/permis-aac", permanent: true },
      {
        source: "/index.php/critere/",
        destination: "/permis-b#conditions-inscription",
        permanent: true,
      },
      {
        source: "/index.php/plan-de-gestion-des-reclamations/",
        destination: "/reclamations",
        permanent: true,
      },
      { source: "/index.php/reglements/", destination: "/mentions-legales", permanent: true },
      {
        source: "/index.php/permis-b-avec-le-code-1390e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-b-sans-le-code-1150e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/conduite-accompagnee-avec-le-code-1420e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/conduite-accompagnee-sans-le-code-1250e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-boite-automatique-avec-le-code-1150e/",
        destination: "/tarifs",
        permanent: true,
      },
      {
        source: "/index.php/permis-boite-automatique-sans-le-code-800e/",
        destination: "/tarifs",
        permanent: true,
      },
      { source: "/index.php/forfait-code-450e/", destination: "/tarifs", permanent: true },
    ];
  },
};

export default nextConfig;
