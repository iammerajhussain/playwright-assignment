@ui @regression
Feature: Products Functionalities

  Scenario: UI-008 Verify products grid
    Given user opens products page
    Then products should be visible

  Scenario: UI-009 Verify product details
    Given user opens products page
    When user opens first product details
    Then product details should appear

  Scenario: UI-010 Search valid product
    Given user opens products page
    When user searches for "Blue Top"
    Then searched product results should appear

  Scenario: UI-011 Search invalid product
    Given user opens products page
    When user searches for "InvalidProduct"
    Then no products found message should appear

  Scenario: UI-012 Filter products by brand
    Given user opens products page
    When user filters products by "Polo"
    Then filtered brand products should appear