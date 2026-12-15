// VM egress proxy compatibility. The Stellar SDK uses axios (CommonJS),
// which breaks under Node env-proxy handling, while global fetch needs the
// proxy. Configure both explicitly from https_proxy when present. No-op
// elsewhere, for example on a judge machine with direct internet.
// Import this module before @stellar/stellar-sdk and @stellar/mpp.
import { createRequire } from 'node:module';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { EnvHttpProxyAgent, setGlobalDispatcher } from 'undici';

const proxyUrl = process.env.https_proxy || process.env.HTTPS_PROXY;
if (proxyUrl) {
  const require = createRequire(import.meta.url);
  const axios = require('axios');
  const agent = new HttpsProxyAgent(proxyUrl);
  axios.defaults.proxy = false;
  axios.defaults.httpAgent = agent;
  axios.defaults.httpsAgent = agent;
  const originalCreate = axios.create.bind(axios);
  axios.create = (config = {}) => originalCreate({ ...config, proxy: false, adapter: 'fetch' });
  setGlobalDispatcher(new EnvHttpProxyAgent());
}
