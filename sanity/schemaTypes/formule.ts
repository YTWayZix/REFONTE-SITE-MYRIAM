import { defineField, defineType } from "sanity";

export const formule = defineType({
  name: "formule",
  title: "Formule",
  type: "document",
  fields: [
    defineField({
      name: "filiere",
      title: "Filière",
      type: "string",
      options: {
        list: [
          { title: "Permis B", value: "Permis B" },
          { title: "Conduite Accompagnée (AAC)", value: "Conduite Accompagnée (AAC)" },
          { title: "Boîte Automatique", value: "Boîte Automatique" },
          { title: "Code de la route", value: "Code de la route" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "variante",
      title: "Variante",
      type: "string",
      description: 'Ex : "Sans le code", "Avec le code", "Code seul"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "prix",
      title: "Prix (€)",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "misEnAvant",
      title: "Mettre en avant (badge)",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { filiere: "filiere", variante: "variante", prix: "prix" },
    prepare({ filiere, variante, prix }) {
      return { title: `${filiere} — ${variante}`, subtitle: `${prix} €` };
    },
  },
});
