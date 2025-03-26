/**
 * Request Collection Manager
 */
const fs = require('fs');
const path = require('path');

class Collection {
  constructor(filePath) {
    this.filePath = filePath;
    this.requests = [];
    this.load();
  }
  
  load() {
    if (fs.existsSync(this.filePath)) {
      const data = fs.readFileSync(this.filePath, 'utf8');
      this.requests = JSON.parse(data);
    }
  }
  
  save() {
    fs.writeFileSync(this.filePath, JSON.stringify(this.requests, null, 2));
  }
  
  add(name, request) {
    this.requests.push({ name, request });
    this.save();
  }
  
  get(name) {
    return this.requests.find(r => r.name === name);
  }
  
  list() {
    return this.requests.map(r => r.name);
  }
  
  remove(name) {
    this.requests = this.requests.filter(r => r.name !== name);
    this.save();
  }
  
  run(name, client) {
    const req = this.get(name);
    if (!req) throw new Error(`Request "${name}" not found`);
    return client.request(req.request.method, req.request.url, req.request);
  }
}

module.exports = Collection;
