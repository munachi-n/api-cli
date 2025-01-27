/**
 * Request History
 */
const fs = require('fs');
const path = require('path');

class History {
  constructor(dir = '.history') {
    this.dir = dir;
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  
  save(request, response) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = path.join(this.dir, `req-${timestamp}.json`);
    fs.writeFileSync(filename, JSON.stringify({ request, response, timestamp }, null, 2));
  }
  
  list() {
    return fs.readdirSync(this.dir)
      .filter(f => f.endsWith('.json'))
      .map(f => {
        const data = JSON.parse(fs.readFileSync(path.join(this.dir, f), 'utf8'));
        return { file: f, timestamp: data.timestamp };
      })
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }
  
  get(filename) {
    return JSON.parse(fs.readFileSync(path.join(this.dir, filename), 'utf8'));
  }
  
  clear() {
    fs.readdirSync(this.dir).forEach(f => fs.unlinkSync(path.join(this.dir, f)));
  }
}

module.exports = History;
