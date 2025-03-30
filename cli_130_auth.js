/**
 * Request Authentication
 */
class Auth {
  static basic(username, password) {
    const encoded = Buffer.from(`${username}:${password}`).toString('base64');
    return { 'Authorization': `Basic ${encoded}` };
  }
  
  static bearer(token) {
    return { 'Authorization': `Bearer ${token}` };
  }
  
  static apiKey(key, name = 'X-API-Key') {
    return { [name]: key };
  }
  
  static oauth2(accessToken) {
    return { 'Authorization': `Bearer ${accessToken}` };
  }
}

class RequestAuth {
  constructor() {
    this.type = null;
    this.credentials = {};
  }
  
  basic(username, password) {
    this.type = 'basic';
    this.credentials = { username, password };
    return Auth.basic(username, password);
  }
  
  bearer(token) {
    this.type = 'bearer';
    this.credentials = { token };
    return Auth.bearer(token);
  }
  
  apiKey(key, name) {
    this.type = 'apikey';
    this.credentials = { key, name };
    return Auth.apiKey(key, name);
  }
  
  getHeaders() {
    if (this.type === 'basic') return Auth.basic(this.credentials.username, this.credentials.password);
    if (this.type === 'bearer') return Auth.bearer(this.credentials.token);
    if (this.type === 'apikey') return Auth.apiKey(this.credentials.key, this.credentials.name);
    return {};
  }
}

module.exports = { Auth, RequestAuth };
