#!/usr/bin/env node
/**
 * API CLI Tool
 */
const http = require('http');
const https = require('https');

class APICli {
  constructor() {
    this.method = 'GET';
    this.url = '';
    this.headers = {};
    this.body = null;
  }
  
  setMethod(method) {
    this.method = method.toUpperCase();
    return this;
  }
  
  setUrl(url) {
    this.url = url;
    return this;
  }
  
  setHeader(key, value) {
    this.headers[key] = value;
    return this;
  }
  
  setBody(body) {
    this.body = typeof body === 'string' ? body : JSON.stringify(body);
    this.headers['Content-Type'] = 'application/json';
    return this;
  }
  
  send() {
    return new Promise((resolve, reject) => {
      const client = this.url.startsWith('https') ? https : http;
      const options = {
        method: this.method,
        headers: this.headers
      };
      
      const req = client.request(this.url, options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
      });
      
      req.on('error', reject);
      if (this.body) req.write(this.body);
      req.end();
    });
  }
}

module.exports = APICli;
