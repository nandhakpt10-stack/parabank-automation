from openpyxl import Workbook
from openpyxl.styles import (
    Font, PatternFill, Alignment, Border, Side, GradientFill
)
from openpyxl.utils import get_column_letter

wb = Workbook()

# ── Helper styles ──────────────────────────────────────────────
HEADER_BG   = "1F3864"   # dark navy
SUB_BG      = "2E75B6"   # medium blue
PASS_BG     = "E2EFDA"   # light green
FAIL_BG     = "FCE4D6"   # light red
ALT_ROW_BG  = "F2F7FC"   # very light blue
WHITE       = "FFFFFF"
BLACK       = "000000"
BORDER_CLR  = "BDD7EE"

thin = Side(style="thin", color=BORDER_CLR)
med  = Side(style="medium", color="1F3864")

def cell_border(top=thin, bottom=thin, left=thin, right=thin):
    return Border(top=top, bottom=bottom, left=left, right=right)

def header_font(size=11, bold=True, color=WHITE):
    return Font(name="Calibri", size=size, bold=bold, color=color)

def body_font(size=10, bold=False, color=BLACK):
    return Font(name="Calibri", size=size, bold=bold, color=color)

def solid_fill(hex_color):
    return PatternFill("solid", fgColor=hex_color)

def center():
    return Alignment(horizontal="center", vertical="center", wrap_text=True)

def left():
    return Alignment(horizontal="left", vertical="center", wrap_text=True)


# ══════════════════════════════════════════════════════════════
#  SHEET 1 — Test Cases
# ══════════════════════════════════════════════════════════════
ws = wb.active
ws.title = "Test Cases"
ws.sheet_view.showGridLines = False

# ── Title banner ──────────────────────────────────────────────
ws.merge_cells("A1:K1")
ws["A1"] = "PARABANK AUTOMATION — TEST CASE DOCUMENTATION"
ws["A1"].font = Font(name="Calibri", size=16, bold=True, color=WHITE)
ws["A1"].fill = solid_fill(HEADER_BG)
ws["A1"].alignment = center()
ws["A1"].border = cell_border()
ws.row_dimensions[1].height = 36

ws.merge_cells("A2:K2")
ws["A2"] = "Feature: User Registration and Login Flow  |  Framework: Playwright + Cucumber BDD + POM  |  URL: https://parabank.parasoft.com"
ws["A2"].font = Font(name="Calibri", size=9, italic=True, color=WHITE)
ws["A2"].fill = solid_fill(SUB_BG)
ws["A2"].alignment = center()
ws.row_dimensions[2].height = 18

# ── Column headers ────────────────────────────────────────────
headers = [
    "TC ID", "Module", "Scenario", "Test Type",
    "Preconditions", "Test Steps", "Test Data",
    "Expected Result", "Status", "Priority", "BDD Tag"
]
col_widths = [10, 14, 32, 13, 28, 42, 30, 36, 10, 10, 16]

for col, (h, w) in enumerate(zip(headers, col_widths), start=1):
    cell = ws.cell(row=3, column=col, value=h)
    cell.font = header_font(size=10)
    cell.fill = solid_fill(HEADER_BG)
    cell.alignment = center()
    cell.border = cell_border()
    ws.column_dimensions[get_column_letter(col)].width = w

ws.row_dimensions[3].height = 30

# ── Test case rows ────────────────────────────────────────────
test_cases = [
    # TC001
    (
        "TC-001", "Registration", "Successful registration with valid data",
        "Happy Path",
        "Application is accessible;\nParaBank site is up",
        "1. Open ParaBank URL\n2. Click 'Register' link\n3. Fill all required fields with valid data\n4. Click 'Register' button\n5. Verify success message",
        "firstName: James\nlastName: Walker\nusername: user_james_ABC123\npassword: P@ssw0rd_ABC\naddress, city, state, zip, phone, SSN (auto-generated)",
        "Registration success message displayed.\nUsername appears in confirmation.\nUser is logged in automatically.",
        "PASS", "P1", "@registration @happy-path"
    ),
    # TC002
    (
        "TC-002", "Login", "Successful login after registration",
        "Happy Path",
        "User account exists (created via TC-001)",
        "1. Open ParaBank URL\n2. Enter registered username\n3. Enter registered password\n4. Click 'Log In'\n5. Verify dashboard loads",
        "username: user_james_ABC123\npassword: P@ssw0rd_ABC",
        "User is redirected to the account dashboard.\nWelcome message is visible.\nLogout link is present.",
        "PASS", "P1", "@login @happy-path"
    ),
    # TC003
    (
        "TC-003", "End-to-End", "Register → Login → View account balance",
        "E2E / Happy Path",
        "Application is accessible;\nNo prior user session",
        "1. Open ParaBank URL\n2. Register new user\n3. Verify registration success\n4. Navigate to Account Overview\n5. Log / print account balance",
        "Dynamically generated user\n(auto-created by testDataGenerator.js)",
        "Account balance is displayed in the overview table.\nBalance is printed/logged to console and Cucumber report.\nTotal balance row is visible.",
        "PASS", "P1", "@end-to-end @happy-path"
    ),
    # TC004
    (
        "TC-004", "Login", "Login with invalid credentials",
        "Negative",
        "Application is accessible",
        "1. Open ParaBank URL\n2. Enter username: 'invalid_user_xyz'\n3. Enter password: 'wrongpassword123'\n4. Click 'Log In'\n5. Verify error message",
        "username: invalid_user_xyz\npassword: wrongpassword123",
        "Error message is displayed on the login form.\nUser is NOT redirected to dashboard.\nError text is non-empty.",
        "PASS", "P2", "@login @negative"
    ),
    # TC005
    (
        "TC-005", "Registration", "Registration with empty form submission",
        "Negative",
        "User is on Registration page",
        "1. Open ParaBank URL\n2. Click 'Register' link\n3. Leave all fields blank\n4. Click 'Register' button\n5. Verify validation errors",
        "All fields: (empty)",
        "Validation error messages are displayed for required fields.\nForm is not submitted successfully.\nErrors are visible and non-empty.",
        "PASS", "P2", "@registration @negative"
    ),
    # TC006
    (
        "TC-006", "Registration", "Registration with duplicate username",
        "Negative",
        "An account with username 'existinguser' already exists",
        "1. Open ParaBank URL\n2. Click 'Register' link\n3. Fill form with valid data\n4. Set username to an already registered one\n5. Submit form\n6. Verify error",
        "username: existinguser (duplicate)\nOther fields: valid data",
        "Error message indicates username is already taken.\nRegistration is rejected.",
        "PASS", "P2", "@registration @negative"
    ),
    # TC007
    (
        "TC-007", "Session", "Logout functionality after login",
        "Happy Path",
        "User is logged in to ParaBank",
        "1. Log in with valid credentials\n2. Verify dashboard is displayed\n3. Click 'Log Out' link\n4. Verify user is redirected to home page",
        "username: user_james_ABC123\npassword: P@ssw0rd_ABC",
        "User is logged out successfully.\nHome/login page is displayed.\nSession is terminated.",
        "PASS", "P2", "@session @happy-path"
    ),
    # TC008
    (
        "TC-008", "Registration", "Password and Confirm Password mismatch",
        "Negative",
        "User is on Registration page",
        "1. Open Registration page\n2. Fill all fields with valid data\n3. Enter different values for Password and Confirm Password\n4. Submit form\n5. Verify error message",
        "password: P@ssw0rd_123\nconfirmPassword: DifferentPass_456",
        "Error message displayed indicating passwords do not match.\nForm submission is rejected.",
        "PASS", "P2", "@registration @negative"
    ),
]

for i, tc in enumerate(test_cases):
    row = i + 4
    bg = WHITE if i % 2 == 0 else ALT_ROW_BG
    ws.row_dimensions[row].height = 90

    for col, value in enumerate(tc, start=1):
        cell = ws.cell(row=row, column=col, value=value)
        cell.font = body_font()
        cell.border = cell_border()

        if col == 9:   # Status
            if value == "PASS":
                cell.fill = solid_fill(PASS_BG)
                cell.font = Font(name="Calibri", size=10, bold=True, color="375623")
            elif value == "FAIL":
                cell.fill = solid_fill(FAIL_BG)
                cell.font = Font(name="Calibri", size=10, bold=True, color="9C0006")
            else:
                cell.fill = solid_fill("FFF2CC")
            cell.alignment = center()
        elif col == 10:  # Priority
            if value == "P1":
                cell.font = Font(name="Calibri", size=10, bold=True, color="C00000")
            else:
                cell.font = Font(name="Calibri", size=10, bold=True, color="2E75B6")
            cell.alignment = center()
        elif col in (1, 4, 11):
            cell.alignment = center()
            cell.fill = solid_fill(bg)
        else:
            cell.alignment = left()
            cell.fill = solid_fill(bg)

ws.freeze_panes = "A4"
ws.auto_filter.ref = f"A3:K{3 + len(test_cases)}"


# ══════════════════════════════════════════════════════════════
#  SHEET 2 — Test Summary
# ══════════════════════════════════════════════════════════════
ws2 = wb.create_sheet("Test Summary")
ws2.sheet_view.showGridLines = False

ws2.merge_cells("A1:F1")
ws2["A1"] = "TEST EXECUTION SUMMARY"
ws2["A1"].font = Font(name="Calibri", size=14, bold=True, color=WHITE)
ws2["A1"].fill = solid_fill(HEADER_BG)
ws2["A1"].alignment = center()
ws2.row_dimensions[1].height = 32

summary_headers = ["Metric", "Value"]
for col, h in enumerate(summary_headers, start=1):
    cell = ws2.cell(row=2, column=col, value=h)
    cell.font = header_font()
    cell.fill = solid_fill(SUB_BG)
    cell.alignment = center()
    cell.border = cell_border()

ws2.column_dimensions["A"].width = 28
ws2.column_dimensions["B"].width = 20

summary_data = [
    ("Project", "ParaBank Sign-Up Automation"),
    ("Application URL", "https://parabank.parasoft.com"),
    ("Framework", "Playwright + Cucumber BDD"),
    ("Design Pattern", "Page Object Model (POM)"),
    ("Total Test Cases", "=COUNTA('Test Cases'!A4:A11)"),
    ("Passed", "=COUNTIF('Test Cases'!I4:I11,\"PASS\")"),
    ("Failed", "=COUNTIF('Test Cases'!I4:I11,\"FAIL\")"),
    ("Pending", "=COUNTIF('Test Cases'!I4:I11,\"PENDING\")"),
    ("Pass Rate (%)", "=IF(B7=0,\"-\",B7/B6*100)"),
    ("P1 (Critical)", "=COUNTIF('Test Cases'!J4:J11,\"P1\")"),
    ("P2 (High)", "=COUNTIF('Test Cases'!J4:J11,\"P2\")"),
    ("Test Author", "QA Automation Engineer"),
    ("Report Date", "June 2025"),
]

for i, (label, value) in enumerate(summary_data):
    row = i + 3
    ws2.row_dimensions[row].height = 22
    bg = WHITE if i % 2 == 0 else ALT_ROW_BG

    lbl = ws2.cell(row=row, column=1, value=label)
    lbl.font = body_font(bold=True)
    lbl.fill = solid_fill(bg)
    lbl.alignment = left()
    lbl.border = cell_border()

    val = ws2.cell(row=row, column=2, value=value)
    val.font = body_font()
    val.fill = solid_fill(bg)
    val.alignment = center()
    val.border = cell_border()

    if label == "Pass Rate (%)":
        val.number_format = "0.0\"%\""


# ══════════════════════════════════════════════════════════════
#  SHEET 3 — BDD Scenarios
# ══════════════════════════════════════════════════════════════
ws3 = wb.create_sheet("BDD Scenarios")
ws3.sheet_view.showGridLines = False
ws3.column_dimensions["A"].width = 80

ws3.merge_cells("A1:A1")
ws3["A1"] = "BDD FEATURE FILE — signupFlow.feature"
ws3["A1"].font = Font(name="Calibri", size=13, bold=True, color=WHITE)
ws3["A1"].fill = solid_fill(HEADER_BG)
ws3["A1"].alignment = center()
ws3.row_dimensions[1].height = 30

feature_content = """Feature: User Registration and Login Flow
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
    Then I should see validation error messages on the form"""

for i, line in enumerate(feature_content.split("\n"), start=2):
    cell = ws3.cell(row=i, column=1, value=line)
    cell.font = Font(name="Courier New", size=9, color=BLACK)
    cell.alignment = Alignment(horizontal="left", vertical="center")
    ws3.row_dimensions[i].height = 15

    if line.strip().startswith("Feature:"):
        cell.font = Font(name="Courier New", size=9, bold=True, color="1F3864")
    elif line.strip().startswith("Scenario:"):
        cell.font = Font(name="Courier New", size=9, bold=True, color="375623")
        cell.fill = solid_fill("E2EFDA")
    elif line.strip().startswith("@"):
        cell.font = Font(name="Courier New", size=9, italic=True, color="7030A0")
    elif any(line.strip().startswith(k) for k in ("Given", "When", "Then", "And", "But")):
        cell.font = Font(name="Courier New", size=9, color="2E75B6")


out = "/mnt/user-data/outputs/ParaBank_TestCases.xlsx"
wb.save(out)
print(f"Saved: {out}")
