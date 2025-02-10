/**
 * Response Validator
 */
class Validator {
  constructor(response) {
    this.response = response;
    this.errors = [];
  }
  
  status(code) {
    if (this.response.status !== code) {
      this.errors.push(`Expected status ${code}, got ${this.response.status}`);
    }
    return this;
  }
  
  statusBetween(min, max) {
    if (this.response.status < min || this.response.status > max) {
      this.errors.push(`Status ${this.response.status} not in range ${min}-${max}`);
    }
    return this;
  }
  
  hasHeader(name) {
    if (!this.response.headers[name.toLowerCase()]) {
      this.errors.push(`Header "${name}" not found`);
    }
    return this;
  }
  
  headerValue(name, value) {
    const actual = this.response.headers[name.toLowerCase()];
    if (actual !== value) {
      this.errors.push(`Header "${name}" expected "${value}", got "${actual}"`);
    }
    return this;
  }
  
  hasBody() {
    if (!this.response.body || this.response.body.trim() === '') {
      this.errors.push('Response body is empty');
    }
    return this;
  }
  
  bodyContains(text) {
    if (!this.response.body.includes(text)) {
      this.errors.push(`Body does not contain "${text}"`);
    }
    return this;
  }
  
  valid() {
    return this.errors.length === 0;
  }
  
  getErrors() {
    return this.errors;
  }
}

module.exports = Validator;
