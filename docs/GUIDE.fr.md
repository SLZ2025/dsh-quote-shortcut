# Citer le texte sélectionné avec un raccourci clavier

Citez au clavier le texte sélectionné d’une réponse dans **DeepSeek Harness**.

DeepSeek Harness propose déjà une action native de citation lorsque vous sélectionnez du
texte dans une réponse. Ce plugin l’associe au clavier : sélectionnez le texte, appuyez
sur `Alt+R`, et la sélection est insérée comme citation Markdown dans le champ de saisie
actif. Inutile de copier, coller ou retaper le texte.

## Prérequis

- DeepSeek Harness avec le client Web (l’application de bureau l’inclut).
- Compatibilité déclarée avec DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`.

## Installation

1. Ouvrez **Plugins** dans DeepSeek Harness.
2. Installez le bundle `dsh-quote-shortcut@0.2.0`.
3. Si la partie cliente n’est pas active immédiatement, **rechargez la page une fois**.

Pour le développement local, indiquez au programme d’installation le chemin absolu de ce
dossier plutôt que le nom du paquet npm.

## Utilisation

1. Sélectionnez du texte dans une réponse pour rendre l’action native de citation disponible.
2. Appuyez sur `Alt+R` dans DeepSeek Harness Desktop sous Windows, macOS ou Linux.
3. Le texte sélectionné est inséré comme citation Markdown dans le champ de saisie actif.

Dans un profil Web exécuté dans le navigateur, aucune combinaison n’est définie par défaut ;
configurez-la dans les paramètres. Sans sélection de texte utilisable ou lorsqu’une boîte
modale est ouverte, le raccourci n’est pas intercepté et les autres actions restent disponibles.

## Modifier le raccourci

Ouvrez **Paramètres → Raccourcis clavier** (`Ctrl+/` sous Windows), recherchez
`引用选中文本`, `quote` ou `quote selection`, sélectionnez la commande et enregistrez la
combinaison souhaitée. Vous pouvez aussi y supprimer l’attribution ou rétablir celle par défaut.

Le libellé de la commande est actuellement `引用选中文本` dans toutes les langues de
l’interface ; ses alias anglais restent accessibles à la recherche.

## Bon à savoir

- **Native, pas émulée.** Le plugin appelle l’action de citation et le chemin d’insertion
  dans le champ de saisie propres à DSH. Il n’analyse pas le Markdown, ne modifie pas le DOM
  du champ de saisie et n’accède pas au presse-papiers.
- **Respecte la sélection.** Si la sélection a disparu ou si le champ de saisie refuse la
  citation, rien n’est inséré et la sélection reste intacte.
- **Uniquement côté client et autonome.** Aucune route Host, dépendance supplémentaire,
  requête réseau, télémétrie ou stockage persistant.
- **Vérifié sous Windows Desktop.** Les valeurs par défaut pour macOS et Linux reposent sur
  les mêmes API publiques, mais n’ont pas été testées séparément sur ces systèmes.

Pour l’enregistrement du raccourci, le pont de sélection invisible et les notes de cycle de
vie, consultez les
[détails techniques](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
et le [README anglais](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.md).
