# Test Plan

The following cases are proposed for manual execution after installing dependencies and starting the application. Record the actual result and date when you run them.

| ID | Test case | Expected result |
|---|---|---|
| TC-01 | Open the home page | Portal dashboard is displayed |
| TC-02 | Load `/api/health` | JSON status is `ok` |
| TC-03 | Load `/api/routes` | Route list and count are returned |
| TC-04 | Search for `Cheyyar` | Matching route is displayed |
| TC-05 | Search for an unknown term | Empty-state message is displayed |
| TC-06 | Add route with wrong admin key | API responds with 401 |
| TC-07 | Add route with valid admin key and complete data | API responds with 201 and saves route |
| TC-08 | Update a missing route ID | API responds with 404 |
| TC-09 | Delete a missing route ID | API responds with 404 |
| TC-10 | Resize browser to mobile width | Layout adapts to a single-column view |

## Test execution record

Do not claim test success until each case has been run in the local environment. Fill in the actual result, date and any defect observed before final academic submission.
