import { describe, expect, it } from "vitest";
import {
  cityLabel,
  defaultLocation,
  demoBusinesses,
  distanceKm,
  filterBusinesses,
  MAX_PHOTOS,
  photoLimitError,
  directionsUrl,
} from "./data";
describe("Cerca de Ti prototype rules", () => {
  it("allows up to five gallery photographs", () => {
    expect(MAX_PHOTOS).toBe(5);
    expect(photoLimitError(2, 3)).toBe("");
    expect(photoLimitError(2, 4)).not.toBe("");
    expect(photoLimitError(5, 1)).not.toBe("");
  });
  it("includes at least three corner stores", () => {
    expect(
      demoBusinesses.filter((b) => b.category === "Tiendas de barrio").length,
    ).toBeGreaterThanOrEqual(3);
  });
  it("includes at least two hardware shops", () => {
    expect(
      demoBusinesses.filter((b) => b.category === "Ferreterías").length,
    ).toBeGreaterThanOrEqual(2);
  });
  it("includes at least three restaurants", () => {
    expect(
      demoBusinesses.filter((b) => b.category === "Restaurantes").length,
    ).toBeGreaterThanOrEqual(3);
  });
  it("includes at least two bakeries", () => {
    expect(demoBusinesses.filter((b) => b.category === "Panaderías").length).toBeGreaterThanOrEqual(
      2,
    );
  });
  it("combines the name search and business category", () => {
    expect(filterBusinesses(demoBusinesses, "panaderia", "Panaderías").map((b) => b.id)).toEqual([
      "local-1",
      "local-9",
    ]);
    expect(filterBusinesses(demoBusinesses, "panaderia", "Ferreterías")).toHaveLength(0);
  });
  it("opens Google Maps with the establishment destination coordinates", () => {
    const business = demoBusinesses[0];
    if (!business) throw new Error("Missing bakery");
    expect(directionsUrl(business)).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=-0.183,-78.47",
    );
  });
  it("starts the reference location in Quito, Pichincha", () => {
    expect(cityLabel).toBe("Quito, Pichincha");
    expect(defaultLocation).toEqual({ lat: -0.1807, lng: -78.4678 });
    expect(demoBusinesses.every((b) => b.lat < 0 && b.lat > -0.35 && b.lng < -78.3 && b.lng > -78.7)).toBe(
      true,
    );
    expect(demoBusinesses[0]?.address.endsWith("Quito")).toBe(true);
  });
  it("calculates proximity from the given visitor location", () => {
    expect(
      distanceKm({ lat: -0.1807, lng: -78.4678 }, { lat: -0.1807, lng: -78.4678 }),
    ).toBe(0);
    expect(
      distanceKm({ lat: -0.1807, lng: -78.4678 }, { lat: -0.0807, lng: -78.4678 }),
    ).toBeCloseTo(11.119, 2);
  });
});
