# Feature: ParaBank User Registration and Authentication
# Author: QA Automation Engineer
# Framework: Playwright + Cucumber (BDD) with Page Object Model (POM)

@signup @smoke
Feature: User Registration and Login Flow
  As a new visitor to ParaBank
  I want to register for a new account and log in with my credentials
  So that I can access my banking dashboard and view my account balance

  Background:
    Given I am on the ParaBank home page

  @registration @happy-path
  Scenario: Successful new user registration with valid data
    When I click on the "Register" link
    And I fill in the registration form with valid user details
    And I submit the registration form
    Then I should see a successful registration message
    And my account should be created with the provided username

  @login @happy-path
  Scenario: Successful login with registered credentials
    Given a user account has been successfully registered
    When I log in with the registered username and password
    Then I should be redirected to the account dashboard
    And I should see a welcome message on the dashboard

  @end-to-end @happy-path
  Scenario: Complete sign-up flow - Register then login and view balance
    When I click on the "Register" link
    And I fill in the registration form with valid user details
    And I submit the registration form
    Then I should see a successful registration message
    When I navigate to the account overview page
    Then the account balance should be displayed and logged to console

  @login @negative
  Scenario: Login attempt with invalid credentials should fail
    When I attempt to log in with username "invalid_user_xyz" and password "wrongpassword123"
    Then I should see an error message indicating invalid credentials

  @registration @negative
  Scenario: Registration with missing required fields should show validation errors
    When I click on the "Register" link
    And I submit the registration form without filling in any fields
    Then I should see validation error messages on the form
