@ui  @regression @smoke
Feature: Authentication Functionality

  Scenario: UI-004 Register new user
    Given user launches automation exercise application
    When user registers new account
    Then account should be created successfully

  Scenario: UI-005 Login with valid credentials
    Given user launches automation exercise application
    When user logs in with valid credentials
    Then logged in username should appear


  Scenario: UI-006 Login with invalid credentials
    Given user launches automation exercise application
    When user logs in with invalid credentials
    Then invalid login error should appear

  Scenario: UI-007 Logout functionality
    Given user logged into application
    When user clicks logout button
    Then user should navigate to login page