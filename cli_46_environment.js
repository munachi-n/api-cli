/**
 * Environment Manager
 */
const fs = require('fs');

class Environment {
  constructor(data = {}) {
    this.data = data;
    this.variables = {};
  }
  
  set(key, value) {
    this.variables[key] = value;
  }
  
  get(key) {
    return this.variables[key];
  }
  
  setFromObject(obj) {
    Object.assign(this.variables, obj);
  }
  
  interpolate(str) {
    return str.replace(/\{\{(\w+)\}\}/g, (_, key) => this.get(key) || '');
  }
  
  load(filePath) {
    if (fs.existsSync(filePath)) {
      this.variables = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  }
  
  save(filePath) {
    fs.writeFileSync(filePath, JSON.stringify(this.variables, null, 2));
  }
  
  toObject() {
    return { ...this.variables };
  }
}

module.exports = Environment;
