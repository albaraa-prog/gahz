/**
 * The interactive lessons, in the order they are listed on the home screen.
 *
 * To add a lesson: create a file next to this one that exports a `Lesson`
 * (see types.ts and CONTRIBUTING.md), then add it to the list below.
 * `npm test` checks every lesson, and runs each code exercise's solution
 * against its tests.
 */

import { aiSkillsTools } from './ai-skills-tools';
import { bigOBinarySearch } from './big-o-binary-search';
import { conditionsLoops } from './conditions-loops';
import { dockerFirstContainer } from './docker-first-container';
import { gameInterviewWarmup } from './game-interview-warmup';
import { gitContributeToGahz } from './git-contribute-to-gahz';
import { githubActionsCi } from './github-actions-ci';
import { jsFunctionsArrays } from './js-functions-arrays';
import { jsVariables } from './js-variables';
import { pythonAssetChecker } from './python-asset-checker';
import { pythonListsDicts } from './python-lists-dicts';
import { pythonWithAiAssistant } from './python-with-ai-assistant';
import { shaderMathBasics } from './shader-math-basics';
import { sqlFirstQueries } from './sql-first-queries';
import { projectBlenderExportTool } from './project-blender-export-tool';
import { projectDissolveShader } from './project-dissolve-shader';
import { projectFireEffect } from './project-fire-effect';
import { projectProfileUnityScene } from './project-profile-unity-scene';
import { vectorMathsTechArt } from './vector-maths-tech-art';
import { aptitudeWordProblems } from './aptitude-word-problems';
import { behavioralStarAnswers } from './behavioral-star-answers';
import { itFundamentalsJobTest } from './it-fundamentals-job-test';
import { logicSequencesPuzzles } from './logic-sequences-puzzles';
import { oopStrategyPattern } from './oop-strategy-pattern';
import { systemDesignFirstSteps } from './system-design-first-steps';
import { testingTddReview } from './testing-tdd-review';
import { apiRateLimitsCaching } from './api-rate-limits-caching';
import { backendFrameworkBasics } from './backend-framework-basics';
import { frontendHtmlCssReact } from './frontend-html-css-react';
import { networkingTcpTls } from './networking-tcp-tls';
import { plsqlFirstBlocks } from './plsql-first-blocks';
import { restApiBasics } from './rest-api-basics';
import { subnettingDhcpDns } from './subnetting-dhcp-dns';
import { systemsConcurrencyPaths } from './systems-concurrency-paths';
import { csharpLinqAsync } from './csharp-linq-async';
import { dartStreamsPatterns } from './dart-streams-patterns';
import { fintechPaymentsSecurity } from './fintech-payments-security';
import { firebaseRulesAuth } from './firebase-rules-auth';
import { flutterCleanArchitecture } from './flutter-clean-architecture';
import { flutterFirstWidgets } from './flutter-first-widgets';
import { flutterPerformanceStorage } from './flutter-performance-storage';
import { netlifyDeploysRedirects } from './netlify-deploys-redirects';
import { supabaseRls } from './supabase-rls';
import { aiFirstModel } from './ai-first-model';
import { enterpriseTransactions } from './enterprise-transactions';
import { incidentResponseResilience } from './incident-response-resilience';
import { llmTokensContext } from './llm-tokens-context';
import { stakeholderCommunication } from './stakeholder-communication';
import type { Lesson } from './types';
import { vibeCodingSafely } from './vibe-coding-safely';

export const LESSONS: readonly Lesson[] = [
  jsVariables,
  conditionsLoops,
  jsFunctionsArrays,
  bigOBinarySearch,
  pythonListsDicts,
  sqlFirstQueries,
  aiSkillsTools,
  gitContributeToGahz,
  githubActionsCi,
  dockerFirstContainer,
  pythonWithAiAssistant,
  vibeCodingSafely,
  shaderMathBasics,
  pythonAssetChecker,
  vectorMathsTechArt,
  projectDissolveShader,
  projectFireEffect,
  projectBlenderExportTool,
  projectProfileUnityScene,
  gameInterviewWarmup,
  logicSequencesPuzzles,
  aptitudeWordProblems,
  itFundamentalsJobTest,
  oopStrategyPattern,
  systemDesignFirstSteps,
  testingTddReview,
  behavioralStarAnswers,
  frontendHtmlCssReact,
  restApiBasics,
  apiRateLimitsCaching,
  plsqlFirstBlocks,
  backendFrameworkBasics,
  systemsConcurrencyPaths,
  networkingTcpTls,
  subnettingDhcpDns,
  flutterFirstWidgets,
  dartStreamsPatterns,
  flutterCleanArchitecture,
  flutterPerformanceStorage,
  fintechPaymentsSecurity,
  csharpLinqAsync,
  firebaseRulesAuth,
  supabaseRls,
  netlifyDeploysRedirects,
  aiFirstModel,
  llmTokensContext,
  enterpriseTransactions,
  incidentResponseResilience,
  stakeholderCommunication,
];
