
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1040, hash: 'e2b967d89508f8bfcb0c20189da2ade8b9492dcb4040f0d47fd3b689d2e06129', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1406, hash: '1d71937b43b2254f50dd287ac35f429e95b85e5e6bce94d18cb04e97864fc390', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 1110, hash: 'e4d682367519e7ecca2426c86643ce0171936fd9f6ee55a03583beb68d24af2d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-OY7VHHR5.css': {size: 6042, hash: 'zvTltFKGPjY', text: () => import('./assets-chunks/styles-OY7VHHR5_css.mjs').then(m => m.default)}
  },
};
