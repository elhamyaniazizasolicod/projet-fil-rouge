/**
 * Script Node.js de concatenation modulaire des chapitres du rapport.
 * Usage : node concat-chapitres.js
 *
 * Les liens relatifs des chapitres sont écrits par rapport au dossier
 * chapitres/ : ../../ vise le dossier sprint_0/, ../ vise le dossier
 * rapport/. Le fichier consolidé étant généré à la racine de rapport/,
 * le script réécrit ces préfixes pour qu'ils restent valides.
 */

const fs = require('fs');
const path = require('path');

const chapitresDir = path.join(__dirname, 'chapitres');
const outputFile = path.join(__dirname, 'rapport.md');

console.log('--- Compilation du Rapport de Projet ---');

if (!fs.existsSync(chapitresDir)) {
  console.error(`Erreur : Le dossier "${chapitresDir}" n'existe pas.`);
  process.exit(1);
}

const files = fs.readdirSync(chapitresDir)
  .filter(file => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

if (files.length === 0) {
  console.warn('Attention : Aucun chapitre Markdown trouve a compiler.');
  process.exit(0);
}

console.log(`Chapitres detectes (${files.length}) :`);
files.forEach((file, index) => {
  console.log(`  ${index + 1}. ${file}`);
});

let content = `# Rapport de Projet : Service de Location de Voitures (AutoLoc)

> Document consolidé généré automatiquement.

> Date de génération : ${new Date().toISOString().split('T')[0]}

`;

files.forEach(file => {
  const filePath = path.join(chapitresDir, file);
  const chapterContent = fs.readFileSync(filePath, 'utf-8').trim()
    .split('](../../').join('](§UP§/')
    .split('](../').join('](')
    .split('](§UP§/').join('](../');
  content += chapterContent + '\n\n';
});

fs.writeFileSync(outputFile, content.trim() + '\n', 'utf-8');

console.log(`Succes : Rapport compile avec succes dans "${path.basename(outputFile)}" !`);
