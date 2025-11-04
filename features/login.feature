Feature: Login Functionality for SouthWire Login

  Scenario Outline: Successful Login with valid username and password
    Given launch the browser
    And navigate to the login page
    And enter username "<username>" and password "<password>"
    When click the sign in button
    Then should validate "<expected_output>"

    Examples:
      | username        | password        | expected_output                                                  |
      | southwiremain   | Southwire@123   | Southwire_realm                                                  |
      | vassaruser      | wrongPassword   | We didn't recognize the username you entered. Please try again.  |
      | NA              | password123     | Username is Required                                             |
      | southwiremain   | southwire       | Wrong password. Try again or click Forgot password to reset it.  |
      | southwiremain   | NA              | Password is Required                                             |



     