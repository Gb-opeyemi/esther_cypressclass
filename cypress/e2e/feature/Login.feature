Feature: Login

Background: Visiting the site
Given I visit the saucedemo website


Scenario Outline: Logging in with Valid Crendentials
When User Logins with "<email>" and "<password>"
Then User should see the "<message>"

Examples: Login data

  | email         | password | message   |
  | standard_user | secret_sauce  | Dashboard |
  | visual_user | secret_sauce | Dashboard |
  | error_user | secret_sauce | Dashboard |

    