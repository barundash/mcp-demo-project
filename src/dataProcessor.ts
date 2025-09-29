export class DataProcessor {
  processData(data: any[]): any[] {
    return data.map(item => {
      return {
        id: item.id,
        value: item.value * 2,
        timestamp: new Date().toISOString()
      };
    }); // No null checks, no error handling
  }

  async fetchData(url: string): Promise<any> {
    const response = await fetch(url); // No error handling
    const data = await response.json(); // No validation
    return data;
  }

  saveToFile(filename: string, data: any): void {
    const fs = require('fs');
    fs.writeFileSync(filename, JSON.stringify(data)); // No error handling
  }
}
