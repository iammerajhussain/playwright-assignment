@ui @regression
Feature: Contact Us Validation

  Scenario: UI-015 Complete contact us form with attachment
    Given user opens contact us page
    When user fills contact us form
    And user uploads attachment file
    And user submits contact form
    Then contact form success message should appear