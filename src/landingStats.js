import { trackPageVisit } from './utils/statsClient.js';

window.addEventListener('DOMContentLoaded', () => {
  trackPageVisit();
});
