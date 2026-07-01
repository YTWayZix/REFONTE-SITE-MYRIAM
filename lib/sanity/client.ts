import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

export type Formule = {
  _id: string;
  filiere: string;
  variante: string;
  prix: number;
  misEnAvant?: boolean;
};

export async function getFormules(): Promise<Formule[]> {
  return client.fetch(
    `*[_type == "formule"] | order(filiere asc, prix asc){ _id, filiere, variante, prix, misEnAvant }`
  );
}
