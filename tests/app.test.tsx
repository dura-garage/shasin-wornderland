// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import { StoreProvider } from "../src/store";
import { activities, subjects, validate, worldActivities } from "../src/services/content";
import { complete, KEY, load, newPlayer, stars } from "../src/services/storage";

afterEach(() => { cleanup(); localStorage.clear(); });
const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><StoreProvider><App /></StoreProvider></MemoryRouter>);

describe("content", () => {
  it("is valid, with 30 activities and every game type in every world", () => {
    expect(validate(activities)).toEqual([]);
    expect(activities).toHaveLength(30);
    for (const s of subjects) expect(new Set(worldActivities(s.id).map((a) => a.type)).size).toBe(5);
  });
});

describe("storage", () => {
  it("does not award stars twice", () => {
    let p = complete(newPlayer("a"), "x", { correct: 1, total: 2 });
    p = complete(p, "x", { correct: 0, total: 2 });
    expect(stars(p)).toBe(3);
    expect(p.progress.x).toMatchObject({ attempts: 2, best: 50 });
  });
  it("recovers from malformed data", () => {
    localStorage.setItem(KEY, "{oops");
    expect(load().players).toHaveLength(1);
  });
});

describe("app", () => {
  it("plays a quiz through and saves progress", () => {
    open("/activity/math-count");
    const quiz = activities.find((a) => a.id === "math-count");
    if (quiz?.type !== "quiz") throw new Error("expected quiz");
    for (const q of quiz.questions) {
      fireEvent.click(screen.getByRole("button", { name: q.options[q.answer][0] }));
      fireEvent.click(screen.getByRole("button", { name: /Next/ }));
    }
    screen.getByText("You did it!");
    expect(load().players[0].progress["math-count"].best).toBe(100);
  });
  it("switches to Nepali", () => {
    open("/");
    fireEvent.click(screen.getByRole("button", { name: "नेपाली" }));
    screen.getByText("संसारहरू घुम");
  });
});
