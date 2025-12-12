Feature: XE Currency Tables
  As a user
  I want to view currency exchange rates
  So that I can see historical exchange rates

  Background:
    Given I am on the XE currency tables page

  Scenario: should display the default page elements correctly
    Then verify the "Select currency & date" form heading is visible
    And verify the default currency is "USD – US Dollar"
    And verify the default date is yesterday
    And verify the "Live Currency Rates" table heading is visible
    And verify the "Central Bank Rates" table heading is visible

  Scenario: should navigate calendar using arrow buttons
    When I open the date picker
    Then verify the previous month button is enabled
    And verify the next month button is disabled
    When I click the previous month button
    Then verify the calendar shows a different month
    And verify both navigation buttons are enabled
    When I click the next month button
    Then verify the calendar shows the original month

  Scenario Outline: should verify per EUR exchange rate for <currencyCode> on <date>
    When I select date "<date>"
    And I select currency "<currencyCode>"
    And I click the confirm button
    Then verify the EUR exchange rate is <expectedRate> for currency "<currencyCode>"

    Examples:
      | currencyCode | date       | expectedRate          |
      | GBP          | 2023-02-01 | 0.8871386636267415    |
      | USD          | 2023-02-01 | 1.0918121631244302    |
      | GBP          | 2022-08-27 | 0.8494195776483949    |
      | USD          | 2022-08-27 | 0.996683310509376     |
