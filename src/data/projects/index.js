// ZORTRAX
import zSuite from './zortrax/zsuite.json';
import inCloud from './zortrax/incloud.json';
import materialCalibration from './zortrax/materialcalibration.json';

// MBANK
import mbank from './mbank/mbank.json';
import mbankcimonitor from './mbank/mbankcimonitor.json';
import jiraapiintegrationtools from './mbank/jiraapiintegrationtools.json';

// HOME-MADE
import nieMaNudy from './home/niemanudy.json';
import showSize from './home/showsize.json';
import skincrafter from './home/skincrafter.json';
import hacomponents from './home/hacomponents.json';

import { projectDetailsMap } from '../../content/index.js';

const rawProjects = [
  zSuite,
  inCloud,
  materialCalibration,
  mbank,
  mbankcimonitor,
  jiraapiintegrationtools,
  nieMaNudy,
  skincrafter,
  hacomponents,
  showSize,
];

function withDetails(project) {
  return {
    ...project,
    hasDetails: Boolean(project.hasDetails || projectDetailsMap[project.id]),
  };
}

/**
 * Zwraca pola projektu w danym języku. Tłumaczenia trzymane są w kluczu
 * odpowiadającym kodowi języka (np. "pl"); domyślne pola są po angielsku.
 */
export function localizeProject(project, language) {
  const lang = String(language || 'pl').slice(0, 2);
  const translation = (lang !== 'en' && project[lang]) || {};
  return {
    ...project,
    type: translation.type || project.type,
    title: translation.title || project.title,
    description: translation.description || project.description,
  };
}

export const projectList = rawProjects.map((project) => withDetails(project));
export const projectMap = Object.fromEntries(projectList.map((project) => [project.id, project]));
export { projectDetailsMap };
