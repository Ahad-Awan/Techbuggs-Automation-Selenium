Feature: Register for Techbuggs training
  As a visitor
  I want to register for a training course
  So that my details are submitted successfully

  Scenario: Registration for Techbuggs training course
    Given I am on the Techbuggs website
    When I navigate to the Training page
    And I scroll down to the Register Now button
    And I click Register Now
    Then the registration form opens
    When I fill the form with valid details
    And I agree to the terms
    And I submit the form
    Then I should see a submission confirmation
