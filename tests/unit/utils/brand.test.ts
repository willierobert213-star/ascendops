import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { activeBrand, brandName, brandCommand } from '../../../src/utils/brand';

let savedBrand: string | undefined;

beforeEach(() => {
  savedBrand = process.env.ASCENDOPS_BRAND;
});

afterEach(() => {
  if (savedBrand === undefined) {
    delete process.env.ASCENDOPS_BRAND;
  } else {
    process.env.ASCENDOPS_BRAND = savedBrand;
  }
});

describe('activeBrand', () => {
  it("returns 'ascendops' when ASCENDOPS_BRAND=1", () => {
    process.env.ASCENDOPS_BRAND = '1';
    expect(activeBrand()).toBe('ascendops');
  });

  it("defaults to 'cortextos' when ASCENDOPS_BRAND is unset", () => {
    delete process.env.ASCENDOPS_BRAND;
    expect(activeBrand()).toBe('cortextos');
  });

  it("defaults to 'cortextos' for any value other than exactly '1'", () => {
    for (const value of ['0', 'true', 'yes', '', ' 1', '1 ']) {
      process.env.ASCENDOPS_BRAND = value;
      expect(activeBrand()).toBe('cortextos');
    }
  });
});

describe('brandName', () => {
  it("returns 'AscendOps' under the ascendops brand", () => {
    process.env.ASCENDOPS_BRAND = '1';
    expect(brandName()).toBe('AscendOps');
  });

  it("returns 'cortextOS' under the default brand", () => {
    delete process.env.ASCENDOPS_BRAND;
    expect(brandName()).toBe('cortextOS');
  });
});

describe('brandCommand', () => {
  it("returns 'ascendops' under the ascendops brand", () => {
    process.env.ASCENDOPS_BRAND = '1';
    expect(brandCommand()).toBe('ascendops');
  });

  it("returns 'cortextos' under the default brand", () => {
    delete process.env.ASCENDOPS_BRAND;
    expect(brandCommand()).toBe('cortextos');
  });
});
