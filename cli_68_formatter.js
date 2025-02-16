/**
 * Output Formatter
 */
class Formatter {
  static json(data, pretty = true) {
    return pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
  }
  
  static table(data) {
    if (!Array.isArray(data) || data.length === 0) return '';
    const keys = Object.keys(data[0]);
    const widths = keys.map(k => Math.max(k.length, ...data.map(d => String(d[k] || '').length)));
    
    const header = keys.map((k, i) => k.padEnd(widths[i])).join(' | ');
    const separator = widths.map(w => '-'.repeat(w)).join('-+-');
    const rows = data.map(row => 
      keys.map((k, i) => String(row[k] || '').padEnd(widths[i])).join(' | ')
    );
    
    return [header, separator, ...rows].join('\n');
  }
  
  static http(request, response) {
    let output = `${request.method} ${request.url}\n`;
    output += `Status: ${response.status}\n`;
    output += '\nHeaders:\n';
    for (const [key, value] of Object.entries(response.headers)) {
      output += `  ${key}: ${value}\n`;
    }
    output += '\nBody:\n';
    output += typeof response.body === 'string' ? response.body : JSON.stringify(response.body, null, 2);
    return output;
  }
  
  static curl(request) {
    let cmd = 'curl';
    if (request.method !== 'GET') cmd += ` -X ${request.method}`;
    for (const [key, value] of Object.entries(request.headers || {})) {
      cmd += ` -H "${key}: ${value}"`;
    }
    if (request.body) cmd += ` -d '${request.body}'`;
    cmd += ` "${request.url}"`;
    return cmd;
  }
}

module.exports = Formatter;
