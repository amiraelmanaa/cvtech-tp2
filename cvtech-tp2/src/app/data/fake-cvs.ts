import { Cv } from '../models/cv';

/**
 * FakeCvs : données de secours affichées quand l'API est injoignable
 * (exigence de l'exercice 4).
 */
export const FAKE_CVS: Cv[] = [
  { id: 1, name: 'Sellaouti', firstname: 'Aymen', age: 38, cin: '01234567', job: 'Enseignant chercheur', path: 'images/avatar1.svg' },
  { id: 2, name: 'Sellaouti', firstname: 'Skander', age: 7, cin: '07654321', job: 'Étudiant', path: 'images/avatar2.svg' },
  { id: 3, name: 'Worker', firstname: 'Cherche travail', age: 30, cin: '11223344', job: 'Développeur Angular', path: 'images/default.svg' },
];
