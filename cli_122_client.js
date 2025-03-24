/**
 * HTTP Client
 */
const http = require('http');
const https = require('https');
const { URL } = require('url');

class HTTPClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {};
  }
  
  setDefaultHeader(key, value) {
    this.defaultHeaders[key] = value;
    return this;
  }
  
  request(method, path, options = {}) {
    const url = new URL(path, this.baseUrl);
    const client = url.protocol === 'https:' ? https : http;
    
    const opts = {
      method: method.toUpperCase(),
      headers: { ...this.defaultHeaders, ...options.headers }
    };
    
    return new Promise((resolve, reject) => {
      const req = client.request(url, opts, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, body: data }));
      });
      req.on('error', reject);
      if (options.body) req.write(options.body);
      req.end();
    });
  }
  
  get(path, options) { return this.request('GET', path, options); }
  post(path, options) { return this.request('POST', path, options); }
  put(path, options) { return this.request('PUT', path, options); }
  delete(path, options) { return this.request('DELETE', path, options); }
  patch(path, options) { return this.request('PATCH', path, options); }
}

module.exports = HTTPClient;
