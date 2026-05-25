@ui @regression
Feature: Cart Functionalities

  Scenario: UI-013 Add product to cart
    Given user opens products page for cart
    When user adds product to cart
    Then cart should contain added product

  Scenario: UI-014 Update cart quantity
    Given user has added product to cart
    When user updates cart quantity
    Then updated cart total should appear
