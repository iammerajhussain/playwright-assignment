@ui @smoke @regression
Feature: Network Interception Validation

  Scenario: UI-016 Validate UI under blocked image assets
    Given user blocks heavy image assets
    When user launches automation exercise application
    Then application layout should remain stable