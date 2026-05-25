@ui @regression
Feature: Multi Context Session Sharing

  Scenario: UI-017 Share authenticated session across contexts
    Given user logs into application in browser context A
    When user transfers cookies into browser context B
    Then second browser context should remain authenticated