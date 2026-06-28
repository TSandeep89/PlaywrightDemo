import {inventoryLocators} from '../Locators/Pdpnewlocators';
import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class PdpNewPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async ProductitemNameClick() {
    await this.click(inventoryLocators.inventoryItemName);
  }

  async ProductitemAddtoCart() {
    await this.click(inventoryLocators.addToCartBackpack);
  }

}




