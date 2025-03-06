/**
 * Response Handler
 */
class ResponseHandler {
  constructor(response) {
    this.status = response.status;
    this.headers = response.headers;
    this.body = response.body;
  }
  
  json() {
    try {
      return JSON.parse(this.body);
    } catch {
      return this.body;
    }
  }
  
  text() {
    return this.body;
  }
  
  statusText() {
    const codes = {
      200: 'OK', 201: 'Created', 204: 'No Content',
      400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found',
      500: 'Internal Server Error', 502: 'Bad Gateway', 503: 'Service Unavailable'
    };
    return codes[this.status] || 'Unknown';
  }
  
  isSuccess() {
    return this.status >= 200 && this.status < 300;
  }
  
  isRedirect() {
    return this.status >= 300 && this.status < 400;
  }
  
  isClientError() {
    return this.status >= 400 && this.status < 500;
  }
  
  isServerError() {
    return this.status >= 500;
  }
  
  getHeader(name) {
    return this.headers[name] || this.headers[name.toLowerCase()];
  }
}

module.exports = ResponseHandler;
