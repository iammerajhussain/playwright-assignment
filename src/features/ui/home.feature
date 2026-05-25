@ui @regression
Feature: Home Page Validation

  Scenario: UI-001 Verify home page elements and sections
    Given user launches automation exercise application
    Then homepage logo should be visible
    And category section should be visible
    And features section should be visible

  Scenario: UI-002 Validate global header navigation
    Given user launches automation exercise application
    Then global navigation menu should be visible

  Scenario: UI-003 Navigate to signup login page
    Given user launches automation exercise application
    When user clicks signup login button
    Then login signup page should appear