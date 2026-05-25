@api @regression
Feature: Automation Exercise API Validation

  @smoke
  Scenario: API-001 Validate GET products list
    When user executes GET products list API
    Then products list response should be valid

  Scenario: API-002 Validate invalid POST products list
    When user executes invalid POST products list API
    Then invalid method response should appear

  Scenario: API-003 Validate brands list
    When user executes GET brands list API
    Then brands list response should be valid

  Scenario: API-004 Validate invalid PUT brands list
    When user executes invalid PUT brands list API
    Then invalid put response should appear

  Scenario: API-005 Validate product search
    When user searches product "Blue Top"
    Then searched products response should be valid

  Scenario: API-006 Validate missing search parameter
    When user searches product without parameter
    Then validation error response should appear

  @smoke
  Scenario: API-007 Complete user lifecycle validation
    When user creates new account via API
    And user updates account via API
    And user fetches account details via API
    And user deletes account via API
    Then complete user lifecycle should succeed

  Scenario: API-008 Validate invalid login API
    When user verifies login with invalid credentials
    Then invalid login API error should appear