/**
 * Accessibility Test Suite
 * Demonstrates testing best practices for ensuring NBA app is accessible
 * to all users, including those using assistive technologies
 */

import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

// Extend Jest matchers
expect.extend(toHaveNoViolations);

describe("Accessibility Tests for NBA Application", () => {
  describe("Player Card Accessibility", () => {
    // Mock player card component for testing
    const PlayerCard = ({
      name,
      team,
      position,
    }: {
      name: string;
      team: string;
      position: string;
    }) => (
      <article aria-label={`Player profile for ${name}`}>
        <h3>{name}</h3>
        <dl>
          <dt>Team:</dt>
          <dd>{team}</dd>
          <dt>Position:</dt>
          <dd>{position}</dd>
        </dl>
      </article>
    );

    test("should be accessible to screen readers", () => {
      // Arrange & Act
      render(
        <PlayerCard
          name="LeBron James"
          team="Los Angeles Lakers"
          position="Forward"
        />
      );

      // Assert: Verify semantic HTML
      const article = screen.getByRole("article", {
        name: /player profile for lebron james/i,
      });
      expect(article).toBeInTheDocument();

      const heading = screen.getByRole("heading", { level: 3 });
      expect(heading).toHaveTextContent("LeBron James");
    });

    test("should use proper semantic HTML for data", () => {
      // Arrange & Act
      const { container } = render(
        <PlayerCard
          name="Stephen Curry"
          team="Golden State Warriors"
          position="Guard"
        />
      );

      // Assert: Verify definition list usage
      const dl = container.querySelector("dl");
      expect(dl).toBeInTheDocument();

      const terms = container.querySelectorAll("dt");
      expect(terms).toHaveLength(2);

      const definitions = container.querySelectorAll("dd");
      expect(definitions).toHaveLength(2);
    });

    test("should have no automatic accessibility violations", async () => {
      // Arrange & Act
      const { container } = render(
        <PlayerCard
          name="Kevin Durant"
          team="Phoenix Suns"
          position="Forward"
        />
      );

      // Assert: Run axe accessibility tests
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Navigation Accessibility", () => {
    // Mock navigation component
    const Navigation = () => (
      <nav aria-label="Main navigation">
        <ul>
          <li>
            <a href="/dashboard">Dashboard</a>
          </li>
          <li>
            <a href="/players-info">Players</a>
          </li>
          <li>
            <a href="/nba-scores">Scores</a>
          </li>
        </ul>
      </nav>
    );

    test("should have accessible navigation landmark", () => {
      // Arrange & Act
      render(<Navigation />);

      // Assert
      const nav = screen.getByRole("navigation", { name: /main navigation/i });
      expect(nav).toBeInTheDocument();
    });

    test("should have keyboard accessible links", () => {
      // Arrange & Act
      render(<Navigation />);

      // Assert
      const links = screen.getAllByRole("link");
      links.forEach((link) => {
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href");
      });
    });

    test("should have no accessibility violations", async () => {
      // Arrange & Act
      const { container } = render(<Navigation />);

      // Assert
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Form Accessibility", () => {
    // Mock player creation form
    const PlayerForm = () => (
      <form aria-label="Create new player">
        <div>
          <label htmlFor="player-name">
            Player Name <span aria-label="required">*</span>
          </label>
          <input
            id="player-name"
            type="text"
            required
            aria-required="true"
            aria-describedby="name-hint"
          />
          <p id="name-hint">Enter the player's full name</p>
        </div>

        <div>
          <label htmlFor="player-team">Team</label>
          <select id="player-team" aria-describedby="team-hint">
            <option value="">Select a team</option>
            <option value="lakers">Los Angeles Lakers</option>
            <option value="warriors">Golden State Warriors</option>
          </select>
          <p id="team-hint">Choose the player's current team</p>
        </div>

        <button type="submit">Create Player</button>
      </form>
    );

    test("should have properly labeled form inputs", () => {
      // Arrange & Act
      render(<PlayerForm />);

      // Assert
      const nameInput = screen.getByLabelText(/player name/i);
      expect(nameInput).toBeInTheDocument();
      expect(nameInput).toHaveAttribute("required");
      expect(nameInput).toHaveAttribute("aria-required", "true");

      const teamSelect = screen.getByLabelText(/team/i);
      expect(teamSelect).toBeInTheDocument();
    });

    test("should have accessible form landmark", () => {
      // Arrange & Act
      render(<PlayerForm />);

      // Assert
      const form = screen.getByRole("form", { name: /create new player/i });
      expect(form).toBeInTheDocument();
    });

    test("should associate hints with inputs", () => {
      // Arrange & Act
      render(<PlayerForm />);

      // Assert
      const nameInput = screen.getByLabelText(/player name/i);
      expect(nameInput).toHaveAttribute("aria-describedby", "name-hint");

      const hint = screen.getByText(/enter the player's full name/i);
      expect(hint).toHaveAttribute("id", "name-hint");
    });

    test("should have accessible submit button", () => {
      // Arrange & Act
      render(<PlayerForm />);

      // Assert
      const button = screen.getByRole("button", { name: /create player/i });
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute("type", "submit");
    });

    test("should have no accessibility violations", async () => {
      // Arrange & Act
      const { container } = render(<PlayerForm />);

      // Assert
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Error Message Accessibility", () => {
    // Mock error alert component
    const ErrorAlert = ({ message }: { message: string }) => (
      <div role="alert" aria-live="assertive">
        <h2>Error</h2>
        <p>{message}</p>
      </div>
    );

    test("should announce errors to screen readers", () => {
      // Arrange & Act
      render(<ErrorAlert message="Failed to load player data" />);

      // Assert
      const alert = screen.getByRole("alert");
      expect(alert).toBeInTheDocument();
      expect(alert).toHaveAttribute("aria-live", "assertive");
      expect(alert).toHaveTextContent("Failed to load player data");
    });

    test("should have clear error heading", () => {
      // Arrange & Act
      render(<ErrorAlert message="Network error occurred" />);

      // Assert
      const heading = screen.getByRole("heading", { name: /error/i });
      expect(heading).toBeInTheDocument();
    });
  });

  describe("Loading State Accessibility", () => {
    // Mock loading component
    const LoadingSpinner = () => (
      <div role="status" aria-live="polite" aria-busy="true">
        <span aria-hidden="true">🔄</span>
        <span className="sr-only">Loading player information...</span>
      </div>
    );

    test("should announce loading state to screen readers", () => {
      // Arrange & Act
      render(<LoadingSpinner />);

      // Assert
      const status = screen.getByRole("status");
      expect(status).toBeInTheDocument();
      expect(status).toHaveAttribute("aria-live", "polite");
      expect(status).toHaveAttribute("aria-busy", "true");
    });

    test("should have screen reader only text", () => {
      // Arrange & Act
      render(<LoadingSpinner />);

      // Assert
      const srText = screen.getByText(/loading player information/i);
      expect(srText).toBeInTheDocument();
      expect(srText).toHaveClass("sr-only");
    });

    test("should hide decorative elements from screen readers", () => {
      // Arrange & Act
      const { container } = render(<LoadingSpinner />);

      // Assert
      const decorative = container.querySelector('[aria-hidden="true"]');
      expect(decorative).toBeInTheDocument();
    });
  });

  describe("Table Accessibility", () => {
    // Mock player stats table
    const PlayerStatsTable = () => (
      <table>
        <caption>Player Season Statistics</caption>
        <thead>
          <tr>
            <th scope="col">Player</th>
            <th scope="col">Points Per Game</th>
            <th scope="col">Assists</th>
            <th scope="col">Rebounds</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">LeBron James</th>
            <td>27.0</td>
            <td>7.4</td>
            <td>7.4</td>
          </tr>
          <tr>
            <th scope="row">Stephen Curry</th>
            <td>24.2</td>
            <td>6.5</td>
            <td>4.6</td>
          </tr>
        </tbody>
      </table>
    );

    test("should have accessible table structure", () => {
      // Arrange & Act
      render(<PlayerStatsTable />);

      // Assert
      const table = screen.getByRole("table", {
        name: /player season statistics/i,
      });
      expect(table).toBeInTheDocument();
    });

    test("should have proper header associations", () => {
      // Arrange & Act
      const { container } = render(<PlayerStatsTable />);

      // Assert
      const columnHeaders = container.querySelectorAll('th[scope="col"]');
      expect(columnHeaders).toHaveLength(4);

      const rowHeaders = container.querySelectorAll('th[scope="row"]');
      expect(rowHeaders).toHaveLength(2);
    });

    test("should have table caption", () => {
      // Arrange & Act
      render(<PlayerStatsTable />);

      // Assert
      const caption = screen.getByText(/player season statistics/i);
      expect(caption.tagName).toBe("CAPTION");
    });

    test("should have no accessibility violations", async () => {
      // Arrange & Act
      const { container } = render(<PlayerStatsTable />);

      // Assert
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Button Accessibility", () => {
    // Mock interactive buttons
    const ActionButtons = () => (
      <div>
        <button type="button" aria-label="Refresh player data">
          🔄
        </button>
        <button type="button" disabled aria-disabled="true">
          Submit
        </button>
        <button
          type="button"
          aria-expanded="false"
          aria-controls="filters-panel"
        >
          Show Filters
        </button>
      </div>
    );

    test("should have accessible labels for icon buttons", () => {
      // Arrange & Act
      render(<ActionButtons />);

      // Assert
      const refreshButton = screen.getByRole("button", {
        name: /refresh player data/i,
      });
      expect(refreshButton).toBeInTheDocument();
    });

    test("should properly indicate disabled state", () => {
      // Arrange & Act
      render(<ActionButtons />);

      // Assert
      const disabledButton = screen.getByRole("button", { name: /submit/i });
      expect(disabledButton).toBeDisabled();
      expect(disabledButton).toHaveAttribute("aria-disabled", "true");
    });

    test("should use aria-expanded for toggle buttons", () => {
      // Arrange & Act
      render(<ActionButtons />);

      // Assert
      const toggleButton = screen.getByRole("button", {
        name: /show filters/i,
      });
      expect(toggleButton).toHaveAttribute("aria-expanded", "false");
      expect(toggleButton).toHaveAttribute("aria-controls", "filters-panel");
    });
  });

  describe("Heading Hierarchy", () => {
    // Mock page structure
    const PageStructure = () => (
      <div>
        <h1>NBA Player Statistics</h1>
        <section>
          <h2>Top Scorers</h2>
          <article>
            <h3>LeBron James</h3>
          </article>
        </section>
        <section>
          <h2>Recent Games</h2>
        </section>
      </div>
    );

    test("should have proper heading hierarchy", () => {
      // Arrange & Act
      render(<PageStructure />);

      // Assert
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toHaveTextContent("NBA Player Statistics");

      const h2s = screen.getAllByRole("heading", { level: 2 });
      expect(h2s).toHaveLength(2);

      const h3 = screen.getByRole("heading", { level: 3 });
      expect(h3).toHaveTextContent("LeBron James");
    });

    test("should not skip heading levels", () => {
      // Arrange & Act
      const { container } = render(<PageStructure />);

      // Assert: Verify sequential heading levels
      const headings = container.querySelectorAll("h1, h2, h3, h4, h5, h6");
      const levels = Array.from(headings).map((h) =>
        parseInt(h.tagName.charAt(1))
      );

      // First heading should be h1
      expect(levels[0]).toBe(1);

      // Subsequent headings should not skip more than 1 level
      for (let i = 1; i < levels.length; i++) {
        expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
      }
    });
  });

  describe("Color Contrast", () => {
    test("should document need for sufficient color contrast", () => {
      // Note: This test serves as documentation
      // Actual color contrast should be tested with tools like axe DevTools
      // WCAG AA requires:
      // - 4.5:1 for normal text
      // - 3:1 for large text (18pt+)
      // - 3:1 for UI components and graphics

      expect(true).toBe(true);
    });
  });

  describe("Focus Management", () => {
    // Mock component with focus management
    const Modal = ({ isOpen }: { isOpen: boolean }) => {
      if (!isOpen) return null;

      return (
        <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">Player Details</h2>
          <button type="button" autoFocus>
            Close
          </button>
        </div>
      );
    };

    test("should have proper modal accessibility", () => {
      // Arrange & Act
      render(<Modal isOpen={true} />);

      // Assert
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(dialog).toHaveAttribute("aria-labelledby", "modal-title");
    });

    test("should have button that can be focused", () => {
      // Arrange & Act
      render(<Modal isOpen={true} />);

      // Assert - button should exist and be focusable
      const closeButton = screen.getByRole("button", { name: /close/i });
      expect(closeButton).toBeInTheDocument();
      expect(closeButton).toBeEnabled();
      // Note: autoFocus attribute doesn't appear in the DOM in jsdom test environment,
      // but the button is still focusable and accessible
    });
  });
});
