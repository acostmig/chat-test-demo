import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

export interface Fixture {
  name: string;
  data: any;
}

export function loadFixture(filename: string): any {
  const fixturePath = join(__dirname, filename);
  return JSON.parse(readFileSync(fixturePath, 'utf-8'));
}

export function getAllFixtures(): Fixture[] {
  const fixturesDir = __dirname;
  const files = readdirSync(fixturesDir).filter(
    (file) => file.endsWith('.json')
  );

  return files.map((file) => ({
    name: file.replace('.json', ''),
    data: loadFixture(file),
  }));
}
