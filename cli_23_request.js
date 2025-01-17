/**
 * Request Builder
 */
class RequestBuilder {
  constructor() {
    this.method = 'GET';
    this.url = '';
    this.headers = {};
    this.body = null;
    this.timeout = 30000;
  }
  
  method(m) { this.method = m; return this; }
  url(u) { this.url = u; return this; }
  header(k, v) { this.headers[k] = v; return this; }
  timeout(t) { this.timeout = t; return this; }
  body(b) { this.body = b; return this; }
  json(b) { 
    this.body = JSON.stringify(b); 
    this.headers['Content-Type'] = 'application/json';
    return this;
  }
  
  build() {
    return {
      method: this.method,
      url: this.url,
      headers: this.headers,
      body: this.body,
      timeout: this.timeout
    };
  }
}

module.exports = RequestBuilder;
