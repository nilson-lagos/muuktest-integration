import * as dotenv from 'dotenv';
dotenv.config();

export const credentials = {
  userEmail: process.env.USER_EMAIL || 'antonio.lozano@muuklabs.com',
  userPassword: process.env.USER_PASSWORD || 'Welcome1234!',
  stagingEmail: process.env.STAGING_USER || 'carmen.guevara@muuklabs.com',
  stagingPassword: process.env.STAGING_PASSWORD || 'MuukT2stOr!0n',
};

export const urls = {
  home: process.env.BASE_URL || 'https://myorion.co/',
  orionEvents: '/orionEvents',
  sims: '/sims',
};

export const sims = {
  active: process.env.SIM_ACTIVE || '8910300000001816562',
  suspended: process.env.SIM_SUSPENDED || '8910300000001816563',
  ready: process.env.SIM_READY || '8910300000001816564',
  monthly: process.env.SIM_MONTHLY || '8910300000001816569',
  physical: process.env.SIM_PHYSICAL || '893571100520102967',
  ready2: process.env.SIM_READY_2 || '893571100108996870',
};

export const accounts = {
  muukTest: 'Muuk Test',
};

export const products = {
  flexPlan10mb: '10MB Flex Plan Zona 1 (01) (1 meses)',
  dataPool10mb: '10MB Data Pool Zona 2.5 (01)',
  dataPool20mb: '20MB Data Pool Zona 1 (02)',
  dataPool120mb: '120MB Data Pool Zona 1 (03)',
  fixedPlan3mb: '3MB Fixed Plan Zone 4',
  flexPlan100mb: '100MB Flex Plan Zona 2.5 (02) (2 meses)',
  payAsYouGo: 'Pay As You Go Zone 1',
};

export const timeouts = {
  login: 5_000,
  navigation: 20_000,
  provisioning: 60_000,
  policyLoad: 15_000,
};
