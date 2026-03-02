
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
    'index.csr.html': {size: 1143, hash: '060cba28d10c13b15887d277f49061e733aaaf5b37e522211d994ecc989d40e5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1509, hash: '825e4926ca20cc1eb89e678ccf86cdba656272dcc496b5358ca4085aa04c6c0b', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 1213, hash: '9a9a252d6e00d222e384711aa81b2a8a183c128316beedc7af8add6dd2b67847', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-OY7VHHR5.css': {size: 6042, hash: 'zvTltFKGPjY', text: () => import('./assets-chunks/styles-OY7VHHR5_css.mjs').then(m => m.default)}
  },
};
