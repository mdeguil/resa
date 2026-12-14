const { checkRules } = require("../src/services/bookings.service");

const existing = [
  {
    title: "Cours B3 DEV",
    start_at: "2026-11-26 11:00",
    end_at: "2026-11-26 13:00",
  },
];
const slot = (start, end) => ({
  start: `2026-11-26T${start}`,
  end: `2026-11-26T${end}`,
});

describe("checkRules", () => {
  test("accepte un créneau libre", () => {
    expect(() => checkRules(slot("14:00", "15:00"), existing)).not.toThrow();
  });

  test("accepte un créneau collé à un autre", () => {
    expect(() => checkRules(slot("13:00", "14:00"), existing)).not.toThrow();
  });

  test("accepte un créneau qui finit quand un autre commence", () => {
    expect(() => checkRules(slot("10:00", "11:00"), existing)).not.toThrow();
  });

  test("refuse avant 8h", () => {
    expect(() => checkRules(slot("07:30", "09:00"), [])).toThrow("fermée");
  });

  test("refuse après 18h", () => {
    expect(() => checkRules(slot("17:00", "18:30"), [])).toThrow("fermée");
  });

  test("refuse plus de 4 heures", () => {
    expect(() => checkRules(slot("08:00", "12:30"), [])).toThrow("4 heures");
  });

  test("accepte 4 heures pile", () => {
    expect(() => checkRules(slot("08:00", "12:00"), [])).not.toThrow();
  });

  test("refuse un créneau qui commence pendant une réservation", () => {
    expect(() => checkRules(slot("12:00", "14:00"), existing)).toThrow(
      "déjà réservé",
    );
  });

  test("refuse un créneau qui finit pendant une réservation", () => {
    expect(() => checkRules(slot("10:00", "12:00"), existing)).toThrow(
      "déjà réservé",
    );
  });

  test("refuse un créneau inclus dans une réservation", () => {
    expect(() => checkRules(slot("11:30", "12:30"), existing)).toThrow(
      "déjà réservé",
    );
  });

  test("refuse un créneau identique à une réservation", () => {
    expect(() => checkRules(slot("11:00", "13:00"), existing)).toThrow(
      "déjà réservé",
    );
  });

  test("refuse un créneau qui englobe une réservation existante", () => {
    expect(() => checkRules(slot("10:30", "13:30"), existing)).toThrow(
      "déjà réservé",
    );
  });

  test("refuse un créneau sur deux jours", () => {
    expect(() =>
      checkRules({ start: "2026-11-26T23:00", end: "2026-11-27T01:00" }, []),
    ).toThrow("fermée");
  });
});
