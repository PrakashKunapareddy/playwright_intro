import { setWorldConstructor, World as CucumberWorld } from '@cucumber/cucumber';
import { Browser, Page, BrowserContext } from 'playwright';

export class World extends CucumberWorld {
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;
}

setWorldConstructor(World);
